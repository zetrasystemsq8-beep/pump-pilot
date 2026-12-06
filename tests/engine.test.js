import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { replay, frameSources, parseFrames } from '../src/replay.js';
import { runCycle } from '../src/engine.js';
import { runOnce } from '../src/main.js';
import { loadState, newState } from '../src/persistence.js';
import { checkInvariant } from '../src/portfolio.js';
import { validateConfig } from '../src/config.js';
import { sampleFrames, STEP } from '../samples/scenario.js';
import { testConfig, sampleConfig, tempDir, START } from './helpers.js';

const config = sampleConfig(testConfig());
const quiet = { send: async () => ({}) };
const reasons = (state, symbol) => state.history.trades.filter((t) => t.symbol === symbol).map((t) => `${t.side} ${t.reason}`).join('|');

test('the bot trades the sample market on its own', async () => {
  const { state } = await replay(sampleFrames(), config);
  const bought = state.history.trades.filter((t) => t.side === 'buy').map((t) => t.symbol).sort();
  assert.deepEqual(bought, ['DUMP', 'MOON', 'PULL']);
  assert.match(reasons(state, 'MOON'), /take-profit level 1.*take-profit level 2.*trailing/);
  assert.match(reasons(state, 'DUMP'), /stop-loss/);
  assert.match(reasons(state, 'PULL'), /liquidity|stop-loss/);
  assert.equal(state.seen.tokens[Object.keys(state.seen.tokens).find((k) => k.startsWith('D'))].status, 'rejected');
  assert.equal(state.positions.open.length, 0);
  checkInvariant(state);
});

test('replays are deterministic', async () => {
  const a = await replay(sampleFrames(), testConfig());
  const b = await replay(sampleFrames(), testConfig());
  assert.deepEqual(a.state, b.state);
});

test('books balance with random failures across many seeds', async () => {
  for (let seed = 0; seed < 40; seed += 1) {
    const chaos = testConfig((c) => {
      c.seed = `s${seed}`;
      c.execution.buyFailureProbability = 0.4;
      c.execution.sellFailureProbability = 0.5;
      c.costProfile = seed % 2 ? 'lab' : 'realistic';
      c.costProfiles.realistic.priorityFeeSol = 0;
      c.costProfiles.realistic.tokenAccountRentSol = 0.0005;
      c.costProfiles.realistic.maxRoundTripCostPct = 30;
    });
    const { state } = await replay(sampleFrames(), chaos);
    checkInvariant(state);
    assert.ok(state.portfolio.cashUsd >= 0);
  }
});

test('the portfolio stays consistent across separate runs on disk', async () => {
  const dir = await tempDir();
  const frames = sampleFrames();
  for (const frame of frames) {
    await runOnce({ config, dir, sources: frameSources(() => frame), telegram: quiet, now: frame.time, log: () => {} });
  }
  const { state } = await loadState(dir, config, START);
  const inMemory = await replay(frames, config);
  assert.equal(state.portfolio.cycle, frames.length);
  assert.equal(state.portfolio.cashUsd, inMemory.state.portfolio.cashUsd);
  assert.equal(state.history.trades.length, inMemory.state.history.trades.length);
  assert.ok((await readdir(join(dir, 'reports'))).includes('latest.md'));
  assert.match(await readFile(join(dir, 'reports', 'latest.md'), 'utf8'), /PAPER TRADING ONLY/);
});

test('total API failure means no trades and a saved portfolio', async () => {
  const down = async () => { throw new Error('offline'); };
  const sources = { gecko: { newPools: down, pools: down, tokenInfo: down }, dex: { latestPumpMints: down, pairsForMints: down }, rug: { report: down }, goplus: { report: down } };
  const state = newState(config, START);
  const result = await runCycle({ state, sources, config, now: START });
  assert.equal(state.history.trades.length, 0);
  assert.equal(state.portfolio.cashUsd, 1);
  assert.ok(result.errors.length);
});

async function withOpenPositions() {
  const frames = sampleFrames().slice(0, 2);
  const { state } = await replay(frames, config);
  assert.equal(state.positions.open.length, 3);
  return state;
}

test('lost market data values positions at zero, then writes them off', async () => {
  const state = await withOpenPositions();
  const empty = () => frameSources(() => ({ time: START, pools: [], security: {} }));
  for (let i = 2; i < 5; i += 1) await runCycle({ state, sources: empty(), config, now: START + i * STEP });
  assert.equal(state.positions.open.length, 3);
  assert.equal(state.portfolio.equityUsd, state.portfolio.cashUsd);
  await runCycle({ state, sources: empty(), config, now: START + 80 * 3600000 });
  assert.equal(state.positions.open.length, 0);
  assert.ok(state.positions.closed.every((p) => p.realisedPnlUsd < 0));
});

test('a failed protective sale stays pending and is retried', async () => {
  const state = await withOpenPositions();
  const frame = sampleFrames()[5];
  const failing = structuredClone(config);
  failing.execution.sellFailureProbability = 1;
  await runCycle({ state, sources: frameSources(() => frame), config: failing, now: frame.time });
  const dump = state.positions.open.find((p) => p.symbol === 'DUMP');
  assert.equal(dump.pendingExit.code, 'stop-loss');
  const next = sampleFrames()[6];
  await runCycle({ state, sources: frameSources(() => next), config, now: next.time });
  assert.ok(!state.positions.open.some((p) => p.symbol === 'DUMP'));
  checkInvariant(state);
});

test('changing initial capital in settings does not add money', async () => {
  const state = await withOpenPositions();
  const richer = { ...config, initialBalanceUsd: 100 };
  const frame = sampleFrames()[2];
  const result = await runCycle({ state, sources: frameSources(() => frame), config: richer, now: frame.time });
  assert.equal(state.portfolio.initialBalanceUsd, 1);
  assert.ok(result.errors.some((e) => e.includes('initialBalanceUsd')));
});

test('invalid settings are rejected with a clear message', () => {
  const bad = (change) => () => { const c = structuredClone(testConfig()); change(c); validateConfig(c); };
  assert.throws(bad((c) => { c.exit.stopLossPct = -5; }), /stopLossPct/);
  assert.throws(bad((c) => { c.scoring.weights.volume = 90; }), /add up to 100/);
  assert.throws(bad((c) => { c.sizing.typo = 1; }), /not a recognised/);
  assert.throws(bad((c) => { c.costProfile = 'free'; }), /not defined/);
  assert.throws(bad((c) => { delete c.entry; }), /entry must be an object/);
});

test('recorded frames can be replayed', () => {
  const text = sampleFrames().map((f) => JSON.stringify(f)).join('\n');
  assert.equal(parseFrames(text).length, 12);
  assert.throws(() => parseFrames('{"nope":1}'), /snapshot/);
});

test('an unsellable position is recorded once, then written off', async () => {
  const state = await withOpenPositions();
  const drained = (time) => {
    const base = sampleFrames()[2];
    return { ...base, time, pools: base.pools.map((p) => ({ ...p, liquidityUsd: 50 })), security: {} };
  };
  const step = async (time) => runCycle({ state, sources: frameSources(() => drained(time)), config, now: time });
  const seen = [];
  for (let i = 2; i < 6; i += 1) seen.push(...(await step(START + i * STEP)).decisions.map((d) => d.action));
  assert.ok(seen.includes('sell-failed'), 'a sale that cannot go through must not be reported as a sale');
  assert.ok(!seen.includes('sell'));
  assert.equal(state.history.trades.filter((t) => t.status === 'failed').length, 3);
  assert.equal(state.portfolio.equityUsd, state.portfolio.cashUsd);
  assert.ok(state.positions.open.length > 0, 'still open before the waiting time is over');
  const final = await step(START + 8 * 3600000);
  assert.equal(state.positions.open.length, 0, 'written off after 6 hours, not 72');
  assert.ok(final.decisions.some((d) => d.action === 'write-off'));
  checkInvariant(state);
});
