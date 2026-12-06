#!/usr/bin/env node
import { mkdir, readFile, readdir, stat, rm, appendFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadConfig } from './config.js';
import { createHttpClient } from './http.js';
import { createGeckoTerminal } from './adapters/geckoterminal.js';
import { createDexScreener } from './adapters/dexscreener.js';
import { createRugCheck } from './adapters/rugcheck.js';
import { createGoPlus } from './adapters/goplus.js';
import { runCycle } from './engine.js';
import { loadState, saveState, withLock, writeFileAtomic, recordSnapshots, StateError } from './persistence.js';
import { buildReport, buildDailyReport, shortSummary } from './reporter.js';
import { createTelegram, buildNotifications } from './telegram.js';
import { replay, parseFrames } from './replay.js';
import { appendTrace } from './tracelog.js';
import { sampleFrames, sampleConfig } from '../samples/scenario.js';
import { sleep, dayKey } from './util.js';

const dataDir = () => process.env.PUMPPILOT_DATA_DIR || 'data';

export function liveSources(config, deps = {}) {
  const now = deps.clock ?? Date.now;
  const http = createHttpClient(config, deps);
  return {
    http,
    gecko: createGeckoTerminal(http, now),
    dex: createDexScreener(http, now),
    goplus: createGoPlus(http, now),
    rug: createRugCheck(http, now),
  };
}

export async function runOnce({ config, dir = dataDir(), sources, telegram, now = Date.now(), log = console.log }) {
  return withLock(dir, async () => {
    const { state, fresh } = await loadState(dir, config, now);
    const live = sources ?? liveSources(config);
    const result = await runCycle({ state, sources: live, config, now });

    const reports = join(dir, 'reports');
    await mkdir(reports, { recursive: true });
    let dailyText = null;
    const runtime = state.performance.runtime;
    const previous = Object.keys(state.performance.daily).filter((d) => d < dayKey(now)).sort().at(-1);
    if (previous && runtime.lastDailyReport !== previous) {
      dailyText = buildDailyReport(state, config, previous);
      runtime.lastDailyReport = previous;
      await writeFileAtomic(join(reports, `daily-${previous}.md`), dailyText);
    }
    const messages = buildNotifications({
      state, config, result, now, dailyText,
      started: fresh || process.env.GITHUB_EVENT_NAME === 'workflow_dispatch',
      summaryText: shortSummary(state, config),
    });

    await saveState(dir, state); // Save first, then talk about it.

    const report = buildReport(state, config, { result });
    await writeFileAtomic(join(reports, 'latest.md'), report);
    await writeFileAtomic(join(reports, `daily-${dayKey(now)}.md`), buildDailyReport(state, config, dayKey(now)));
    if (config.recording.enabled) await recordSnapshots(dir, result.frame, config.recording.retainDays);
    if (config.tracking.enabled) await appendTrace(dir, result.frame, config.tracking.retainDays).catch((e) => log(`Could not write the data log: ${e.message}`));
    log(report);
    if (!sources && process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, report);
    await (telegram ?? createTelegram(config)).send(messages);

    const stats = Object.values(live.http?.stats ?? {});
    const noData = stats.some((s) => s.requests > 0) && stats.every((s) => s.ok === 0);
    return { state, result, noData };
  });
}

// A long-established token, used to tell "service down" apart from "token too new".
const REFERENCE_MINT = 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263';

/** Call every data source once and show what came back. */
export async function doctor(config, log = console.log, sources = liveSources(config)) {
  let ok = true;
  const check = async (name, required, fn) => {
    try {
      log(`PASS  ${name}: ${await fn()}`);
    } catch (error) {
      if (required) ok = false;
      log(`${required ? 'FAIL' : 'WARN'}  ${name}: ${error.message}`);
    }
  };
  let sample = null;
  await check('Finding new coins (GeckoTerminal)', true, async () => {
    const pools = await sources.gecko.newPools(1);
    const pump = pools.filter((p) => config.discovery.dexIds.includes(p.dex));
    const dexes = [...new Set(pools.map((p) => p.dex))].join(', ');
    if (!pools.length) throw new Error('response parsed but contained no pools');
    if (!pools.some((p) => p.priceUsd !== null && p.createdAt !== null)) throw new Error('pools lack price or creation time: the format may have changed');
    sample = [...pump].sort((a, b) => (b.liquidityUsd ?? -1) - (a.liquidityUsd ?? -1))[0] ?? pools[0];
    return `${pools.length} pools, ${pump.length} from Pump.fun/PumpSwap, ${pools.filter((p) => p.liquidityUsd !== null).length} with liquidity (dex ids: ${dexes})`;
  });
  const security = (source, mint, pools = []) => async () => {
    const s = await source.report(mint, pools);
    const known = ['top10Pct', 'creatorPct', 'holderCount', 'mintAuthority', 'freezeAuthority'].filter((k) => s[k] !== null);
    if (!known.length) throw new Error('no usable fields: the format may have changed');
    return `usable fields: ${known.join(', ')}`;
  };
  if (config.enrichment.useGoPlus) {
    await check('Safety data for a well-known coin (GoPlus)', true, security(sources.goplus, REFERENCE_MINT));
  }
  if (config.enrichment.useRugCheck) {
    await check('Safety data for a well-known coin (RugCheck)', false, security(sources.rug, REFERENCE_MINT));
  }
  if (sample) {
    await check('Refreshing a coin\'s price (GeckoTerminal)', true, async () => {
      const [p] = await sources.gecko.pools([sample.poolAddress]);
      if (!p) throw new Error('pool not returned');
      return `${p.symbol} price ${p.priceUsd}, liquidity ${p.liquidityUsd}, 1h buyers ${p.txns.h1.buyers}`;
    });
    if (config.enrichment.useGoPlus) {
      // Very new tokens may not be indexed yet, so this one is only a warning.
      await check('Safety data for a brand-new coin (GoPlus)', false, security(sources.goplus, sample.mint, [sample.poolAddress]));
    }
    await check('Extra coin details (GeckoTerminal)', false, async () => {
      const s = await sources.gecko.tokenInfo(sample.mint);
      return `top10 ${s.top10Pct}, creator ${s.creatorPct}`;
    });
    await check('Backup price source (DexScreener)', false, async () => {
      const pairs = await sources.dex.pairsForMints([sample.mint]);
      if (!pairs.length) throw new Error('no pairs for the sample token');
      return `${pairs.length} pair(s), dex ids: ${[...new Set(pairs.map((p) => p.dex))].join(', ')}`;
    });
  }
  log(ok ? '\nGOOD: every data source the bot needs is working.' : '\nPROBLEM: a data source the bot needs is not working. The bot will not trade on missing data.');
  return ok;
}

async function readFrames(path) {
  if (!(await stat(path)).isDirectory()) return parseFrames(await readFile(path, 'utf8'));
  const files = (await readdir(path)).filter((f) => f.endsWith('.jsonl')).sort();
  const frames = [];
  for (const file of files) frames.push(...parseFrames(await readFile(join(path, file), 'utf8')));
  return frames;
}

export async function main(argv) {
  const [command = 'run', ...args] = argv;
  const config = await loadConfig(process.env.PUMPPILOT_CONFIG || 'config/settings.json');

  if (command === 'validate') {
    console.log(`Configuration is valid (cost profile: ${config.costProfile}).`);
  } else if (command === 'run') {
    const { noData } = await runOnce({ config });
    if (noData) {
      console.error('Every data request failed. State was saved; no trades were made on missing data.');
      process.exitCode = 2;
    }
  } else if (command === 'loop') {
    for (;;) {
      try {
        await runOnce({ config });
      } catch (error) {
        console.error(error.message);
        if (error instanceof StateError) throw error;
      }
      await sleep(config.scanIntervalMinutes * 60000);
    }
  } else if (command === 'report') {
    const { state, fresh } = await loadState(dataDir(), config, Date.now());
    console.log(fresh ? 'No saved portfolio yet. Run the bot first.' : buildReport(state, config));
  } else if (command === 'doctor') {
    if (!(await doctor(config))) process.exitCode = 1;
  } else if (command === 'sample') {
    const { state } = await replay(sampleFrames(), sampleConfig(config), {
      onCycle: (r) => r.events.filter((e) => e.type !== 'tokenDiscovered').forEach((e) => console.log(`cycle ${r.cycle}: ${e.text}`)),
    });
    console.log(`\n${buildReport(state, sampleConfig(config), { title: 'SAMPLE MODE - synthetic data, not performance evidence' })}`);
  } else if (command === 'backtest') {
    if (!args[0]) throw new Error('usage: npm run backtest -- <snapshots folder or .jsonl file>');
    const frames = await readFrames(args[0]);
    const { state } = await replay(frames, config);
    console.log(buildReport(state, config, { title: `Replay of ${frames.length} recorded snapshots` }));
    console.log('A replay only covers tokens the bot tracked while recording. It does not prove future profitability.');
  } else if (command === 'telegram-test') {
    const telegram = createTelegram(config);
    if (!telegram.enabled) throw new Error('set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID first');
    const { sent } = await telegram.send(['PumpPilot test message: Telegram is configured correctly.']);
    if (!sent) throw new Error('message was not accepted by Telegram');
    console.log('Test message sent.');
  } else if (command === 'reset') {
    if (!args.includes('--confirm')) throw new Error('this deletes the paper portfolio. Run: npm run reset -- --confirm');
    for (const file of ['portfolio', 'positions', 'trade-history', 'seen-tokens', 'watchlist', 'performance', 'strategy', 'journal']) {
      await rm(join(dataDir(), `${file}.json`), { force: true });
    }
    await rm(join(dataDir(), 'reports'), { recursive: true, force: true });
    console.log('Paper portfolio reset.');
  } else {
    throw new Error(`unknown command "${command}". Commands: run, loop, report, doctor, sample, backtest, validate, telegram-test, reset`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch(async (error) => {
    console.error(`ERROR: ${error.message}`);
    process.exitCode = 1;
    // Best effort: tell the owner that a run failed.
    if (['run', 'loop', undefined].includes(process.argv[2])) {
      try {
        const config = await loadConfig(process.env.PUMPPILOT_CONFIG || 'config/settings.json');
        if (config.telegram.notify.errors) await createTelegram(config).send([`PumpPilot run failed: ${error.message}`]);
      } catch { /* configuration itself is broken */ }
    }
  });
}
