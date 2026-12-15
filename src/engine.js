// One complete cycle: discover, refresh, analyse, exit, enter, account.
// It changes `state` in memory only; saving is the caller's job.
import { discoverTokens } from './scanner.js';
import { fetchMarketData, fetchEnrichment, hasMoved } from './market-data.js';
import { analyzeToken, prefilter } from './analyzer.js';
import { entryBlockers, evaluateExit } from './decision-engine.js';
import { sizePosition } from './position-sizing.js';
import { entryHalts } from './risk-manager.js';
import { simulateBuy, simulateSell } from './simulator.js';
import {
  applyBuy, applySell, applyFailure, writeOff, updateEquity, checkInvariant, dayStats,
} from './portfolio.js';
import { isNum, usd, pct, cleanText } from './util.js';
import { checkPrice } from './sanity.js';

const HISTORY = 24;
const MAX_FAILED_BUYS = 3;
const MAX_CREATOR_LOOKUPS = 3;

const observation = (s, score = null) => ({
  time: s.observedAt, poolAddress: s.poolAddress, priceUsd: s.priceUsd, liquidityUsd: s.liquidityUsd, score,
});

function markSeen(state, mint, status, reason) {
  const record = state.seen.tokens[mint];
  if (record) Object.assign(record, { status, reason });
}

function drop(state, mint, status, reason) {
  delete state.watchlist.tokens[mint];
  markSeen(state, mint, status, reason);
}

function track(state, pool, now) {
  state.watchlist.tokens[pool.mint] = {
    mint: pool.mint, symbol: pool.symbol, name: pool.name, poolAddress: pool.poolAddress, dex: pool.dex,
    createdAt: pool.createdAt, addedAt: now, status: 'pending', evaluations: 0, missed: 0, failedBuys: 0,
    liquidityUsd: pool.liquidityUsd, lastScore: null, lastReason: 'just found', security: null, history: [],
  };
}

function trimWatchlist(state, config) {
  const entries = Object.values(state.watchlist.tokens).sort((a, b) =>
    (b.status === 'watch') - (a.status === 'watch') || (b.liquidityUsd ?? -1) - (a.liquidityUsd ?? -1));
  for (const entry of entries.slice(config.discovery.maxTracked)) drop(state, entry.mint, 'dropped', 'watchlist capacity');
}

export async function runCycle({ state, sources, config, now }) {
  const events = [];
  const errors = [];
  const decisions = [];
  const event = (type, text) => events.push({ type, text });
  const note = (token, action, reason) => {
    const decision = { mint: token.mint, symbol: token.symbol, action, reason };
    decisions.push(decision);
    return decision;
  };
  const { portfolio, positions, watchlist, seen } = state;

  portfolio.cycle += 1;
  const cycle = portfolio.cycle;
  portfolio.lastRunAt = now;
  state.strategy = { updatedAt: now, settings: config };
  if (Math.abs(config.initialBalanceUsd - portfolio.initialBalanceUsd) > 1e-9) {
    errors.push(`initialBalanceUsd in settings (${config.initialBalanceUsd}) differs from the saved portfolio (${portfolio.initialBalanceUsd}). The saved value is used; reset the data to apply a new one.`);
  }
  const day = dayStats(state.performance, now);

  // 1. Discovery
  const { discovered, updates } = await discoverTokens({ sources, seen, config, now, errors });
  for (const pool of discovered) {
    track(state, pool, now);
    event('tokenDiscovered', `${pool.symbol} ${pool.mint}`);
  }
  day.discovered += discovered.length;
  for (const pool of updates) {
    const entry = watchlist.tokens[pool.mint];
    const record = seen.tokens[pool.mint];
    if (entry) {
      if (pool.dex === 'pumpswap' && entry.dex !== 'pumpswap') Object.assign(entry, { poolAddress: pool.poolAddress, dex: pool.dex, history: [] });
    } else if (pool.dex === 'pumpswap' && ['filtered', 'dropped'].includes(record?.status)) {
      // Graduation is a material change, so a previously filtered token gets one more look.
      track(state, pool, now);
      markSeen(state, pool.mint, 'tracked', 'graduated to PumpSwap');
    }
  }
  trimWatchlist(state, config);

  // 2. Market data: open positions have priority.
  const targets = [
    ...positions.open.map((p) => ({ mint: p.mint, poolAddress: p.poolAddress, dex: p.dex })),
    ...Object.values(watchlist.tokens)
      .filter((t) => !positions.open.some((p) => p.mint === t.mint))
      .sort((a, b) => (b.status === 'watch') - (a.status === 'watch') || (b.liquidityUsd ?? -1) - (a.liquidityUsd ?? -1))
      .map((t) => ({ mint: t.mint, poolAddress: t.poolAddress, dex: t.dex })),
  ];
  const fresh = new Map();
  for (const pool of [...discovered, ...updates]) {
    const target = targets.find((t) => t.mint === pool.mint);
    if (target && target.poolAddress === pool.poolAddress && isNum(pool.priceUsd) && !hasMoved(pool)) fresh.set(pool.mint, pool);
  }
  const data = await fetchMarketData({ targets, known: fresh, sources, config, errors });
  const solPrice = [...data.values(), ...discovered, ...updates].map((s) => s.solPriceUsd).find((v) => isNum(v) && v > 0);
  if (solPrice) portfolio.lastSolPriceUsd = solPrice;
  const sol = portfolio.lastSolPriceUsd;

  // Keep the original token age even when the pool changes.
  for (const [mint, snapshot] of data) {
    const known = watchlist.tokens[mint]?.createdAt;
    if (isNum(known)) data.set(mint, { ...snapshot, createdAt: known });
  }

  // 3. Holder and creator data, within the request budget.
  const held = positions.open
    .filter((p) => data.has(p.mint))
    .map((p) => ({ mint: p.mint, poolAddresses: [data.get(p.mint).poolAddress], current: p.security }));
  // Positions with very old data come first, then unchecked candidates, then routine refreshes.
  const overdue = (r) => !r.current || now - r.current.fetchedAt >= config.enrichment.ttlMinutes * 4 * 60000;
  const almost = [];
  const unchecked = [];
  const rechecks = [];
  Object.values(watchlist.tokens)
    .filter((t) => {
      const s = data.get(t.mint);
      return s && isNum(t.createdAt) && now - t.createdAt >= config.scoring.minAgeMinutes * 60000 && !prefilter(s, config);
    })
    // Tokens without any data first, then watched ones.
    .sort((a, b) => Boolean(a.security) - Boolean(b.security) || (b.status === 'watch') - (a.status === 'watch')
      || (a.security?.fetchedAt ?? 0) - (b.security?.fetchedAt ?? 0))
    .forEach((t) => {
      const request = { mint: t.mint, poolAddresses: [t.poolAddress, data.get(t.mint).poolAddress], current: t.security };
      const needsCreator = t.status === 'watch' && t.security?.creatorPct === null && (t.creatorLookups ?? 0) < MAX_CREATOR_LOOKUPS;
      if (needsCreator && almost.length < config.enrichment.maxGeckoInfoPerCycle) {
        t.creatorLookups = (t.creatorLookups ?? 0) + 1;
        almost.push(request);
      } else (t.security ? rechecks : unchecked).push(request);
    });
  const requests = [...held.filter(overdue), ...almost, ...unchecked, ...held.filter((r) => !overdue(r)), ...rechecks];
  const security = await fetchEnrichment({ requests, sources, config, now, errors });

  // 4. Existing positions
  for (const position of [...positions.open]) {
    const rawSnapshot = data.get(position.mint);
    if (!rawSnapshot) {
      position.missedCycles += 1;
      if (position.missedCycles >= config.exit.staleAfterMissedCycles
        && now - position.lastSeenAt >= config.exit.writeOffAfterMissedHours * 3600000) {
        writeOff(state, { id: `c${cycle}-writeoff-${position.mint}`, position, reason: 'no market data for too long', config, now });
        event('positionClosed', `Written off ${position.symbol}: no price data for too long, so it counts as lost. Result ${usd(position.realisedPnlUsd)}`);
        note(position, 'write-off', 'price data has been missing for too long');
      } else {
        if (position.missedCycles === config.exit.staleAfterMissedCycles) {
          errors.push(`no price data for ${position.symbol}, a coin being held; it is now counted as worth zero until data returns`);
        }
        note(position, 'hold', 'no price data this run, so nothing can be done');
      }
      continue;
    }

    // Never believe an upward price that looks impossible; keep the last believable one.
    const checked = checkPrice({ position, snapshot: rawSnapshot, config });
    const snapshot = checked.snapshot;
    if (checked.reason) {
      position.suspectCycles = (position.suspectCycles ?? 0) + 1;
      errors.push(`ignored an impossible-looking price for ${cleanText(position.symbol, 16)}: ${checked.reason}`);
    } else position.suspectCycles = 0;
    position.missedCycles = 0;
    position.lastSeenAt = now;
    position.security = security.get(position.mint) ?? position.security;
    const analysis = analyzeToken({ snapshot, security: position.security, history: position.history, config });
    const decision = evaluateExit({ position, snapshot, analysis, config, now });

    if (snapshot.poolAddress !== position.poolAddress) {
      Object.assign(position, { poolAddress: snapshot.poolAddress, dex: snapshot.dex, history: [], entryLiquidityUsd: snapshot.liquidityUsd ?? 0 });
    }
    position.lastPriceUsd = snapshot.priceUsd;
    position.lastLiquidityUsd = snapshot.liquidityUsd;
    position.peakPriceUsd = Math.max(position.peakPriceUsd, snapshot.priceUsd);
    position.lastScore = analysis.score;
    const trusted = analysis.confidence >= config.scoring.minConfidence;
    position.lowScoreCycles = trusted && analysis.score < config.exit.scoreExitBelow ? position.lowScoreCycles + 1 : trusted ? 0 : position.lowScoreCycles;
    position.unknownLiquidityCycles = isNum(snapshot.liquidityUsd) ? 0 : position.unknownLiquidityCycles + 1;
    position.history = [...position.history, observation(snapshot, analysis.score)].slice(-HISTORY);
    const logged = note(position, decision.action, decision.reason);
    if (decision.action !== 'sell') {
      delete position.unsellableSince;
      continue;
    }
    // The decision says what the bot wants to do. The outcome says what actually happened.
    const result = executeExit({ state, position, snapshot, decision, config, now, cycle, sol, event });
    if (result.outcome === 'failed') {
      logged.action = 'sell-failed';
      logged.reason = `${decision.reason}. The practice sale could not go through (${result.why}), so the bot keeps trying`;
    } else if (result.outcome === 'written-off') {
      logged.action = 'write-off';
      logged.reason = `${decision.reason}. It could not be sold, so it now counts as a total loss`;
    }
  }

  // 5. Tracked and watched tokens
  const candidates = [];
  for (const entry of Object.values(watchlist.tokens)) {
    if (positions.open.some((p) => p.mint === entry.mint)) continue;
    if (now - entry.addedAt > config.discovery.maxWatchHours * 3600000) {
      drop(state, entry.mint, 'filtered', 'watch period expired');
      continue;
    }
    const snapshot = data.get(entry.mint);
    if (!snapshot) {
      entry.missed += 1;
      if (entry.missed >= config.discovery.maxMissedCyclesForWatch) drop(state, entry.mint, 'filtered', 'market data unavailable');
      continue;
    }
    entry.missed = 0;
    Object.assign(entry, { poolAddress: snapshot.poolAddress, dex: snapshot.dex, liquidityUsd: snapshot.liquidityUsd });
    entry.security = security.get(entry.mint) ?? entry.security;
    const remember = (score) => {
      entry.history = [...entry.history, observation(snapshot, score)].slice(-HISTORY);
    };
    const setBack = (reason) => {
      entry.status = 'pending';
      entry.lastReason = reason;
      entry.evaluations += 1;
      note(entry, 'reject-for-now', reason);
      if (entry.evaluations >= config.discovery.maxEvaluationsBeforeReject) drop(state, entry.mint, 'filtered', reason);
    };

    if (!isNum(entry.createdAt) || now - entry.createdAt < config.scoring.minAgeMinutes * 60000) {
      entry.lastReason = `too new: waiting until it is ${config.scoring.minAgeMinutes} minutes old`;
      remember(null);
      continue;
    }
    const analysis = analyzeToken({ snapshot, security: entry.security, history: entry.history, config });
    if (analysis.flags.hard.length) {
      const reason = analysis.flags.hard.map((f) => f.detail).join('; ');
      note(entry, 'reject', reason);
      drop(state, entry.mint, 'rejected', reason);
      continue;
    }
    const blocked = prefilter(snapshot, config);
    if (blocked) {
      remember(null);
      setBack(blocked);
      continue;
    }
    if (!entry.security) {
      entry.lastReason = 'waiting for information on who owns the coin and who created it';
      remember(null);
      continue;
    }
    entry.lastScore = analysis.score;
    if (analysis.verdict === 'reject') {
      remember(analysis.score);
      setBack(`quality score ${analysis.score}/100 is below the ${config.scoring.watchScore} needed to be watched`);
      continue;
    }
    if (entry.status !== 'watch') event('tokenWatched', `Watching ${entry.symbol}: quality score ${analysis.score}/100, ${Math.round(analysis.confidence * 100)}% of the data visible`);
    entry.status = 'watch';
    entry.evaluations = 0;
    const blockers = entryBlockers({ entry, snapshot, analysis, config, now });
    entry.lastReason = blockers[0] ?? 'entry candidate';
    remember(analysis.score);
    if (blockers.length) note(entry, 'watch', blockers.join('; '));
    else if (entry.failedBuys >= MAX_FAILED_BUYS) note(entry, 'watch', 'practice buys keep failing for this coin');
    else candidates.push({ entry, snapshot, analysis });
  }

  // 6. Entries
  let equity = updateEquity(state, config, now).equityUsd;
  let opened = 0;
  candidates.sort((a, b) => b.analysis.score - a.analysis.score);
  for (const { entry, snapshot, analysis } of candidates) {
    const halts = entryHalts({ portfolio, equity, day }, config);
    if (halts.length) {
      note(entry, 'watch', halts.join('; '));
      continue;
    }
    if (opened >= config.sizing.maxNewPositionsPerCycle) {
      note(entry, 'watch', 'already bought the maximum number of coins for one run');
      continue;
    }
    const sizing = sizePosition({ state, snapshot, analysis, equityUsd: equity, config, solPriceUsd: sol });
    if (!sizing.sizeUsd) {
      entry.lastReason = sizing.reason;
      note(entry, 'skip', sizing.reason);
      continue;
    }
    const id = `c${cycle}-buy-${entry.mint}`;
    const fill = simulateBuy({ snapshot, notionalUsd: sizing.sizeUsd, config, solPriceUsd: sol, tradeId: id });
    const reason = `quality score ${analysis.score}/100; buying and selling is expected to cost about ${sizing.roundTripCostPct.toFixed(1)}% in fees and slippage`;
    if (!fill.ok) {
      entry.failedBuys += 1;
      applyFailure(state, { id, side: 'buy', snapshot, fill, reason, config, now });
      note(entry, 'buy-failed', fill.reason);
    } else {
      const position = applyBuy(state, { id, snapshot, fill, analysis, reason, config, now });
      position.security = entry.security;
      position.history = entry.history;
      delete watchlist.tokens[entry.mint];
      markSeen(state, entry.mint, 'traded', reason);
      opened += 1;
      note(position, 'buy', reason);
      event('buy', `BUY (paper) ${position.symbol}: ${usd(fill.costUsd)} at ${fill.fillPriceUsd.toPrecision(5)}. ${reason}`);
    }
    equity = updateEquity(state, config, now).equityUsd;
  }

  const summary = updateEquity(state, config, now);
  day.errors += errors.length;
  checkInvariant(state);
  const recorded = new Map([...discovered, ...updates, ...data.values()].map((s) => [s.poolAddress, s]));
  const frame = {
    time: now,
    pools: [...recorded.values()],
    security: Object.fromEntries([...security]),
  };
  return { cycle, events, errors, decisions, summary, discovered: discovered.length, frame };
}

function executeExit({ state, position, snapshot, decision, config, now, cycle, sol, event }) {
  const id = `c${cycle}-sell-${position.mint}`;
  const sell = (fraction) => simulateSell({
    snapshot, quantity: position.quantity * fraction, config, solPriceUsd: sol, tradeId: id,
    availableCashUsd: state.portfolio.cashUsd,
  });
  let fraction = decision.fraction;
  let fill = sell(fraction);
  // A partial sale too small to cover its fee becomes a full sale.
  if (!fill.ok && fraction < 1 && fill.reason.startsWith('proceeds')) {
    fraction = 1;
    fill = sell(1);
  }
  // An attempt that was never submitted and repeats an earlier failure is not recorded again.
  const repeat = !fill.ok && fill.networkFeeUsd === 0 && position.unsellableSince !== undefined;
  if (repeat) {
    if (now - position.unsellableSince >= config.exit.writeOffUnsellableAfterHours * 3600000) {
      writeOff(state, { id, position, reason: `unable to sell for too long: ${fill.reason}`, config, now });
      event('positionClosed', `Written off ${position.symbol}: it could not be sold for too long, so it counts as lost. Result ${usd(position.realisedPnlUsd)}`);
      return { outcome: 'written-off' };
    }
    return { outcome: 'failed', why: fill.reason };
  }
  const alert = decision.code === 'stop-loss' || decision.code === 'trailing-stop' ? 'stopLoss'
    : decision.code === 'take-profit' ? 'takeProfit' : null;
  if (alert) event(alert, `${position.symbol}: ${decision.reason}`);

  if (!fill.ok) {
    if (fill.reason.startsWith('proceeds')) {
      writeOff(state, { id, position, reason: `${decision.reason}; remaining value below the network fee`, config, now });
      event('positionClosed', `Written off ${position.symbol}: what is left is worth less than the fee to sell it. Result ${usd(position.realisedPnlUsd)}`);
      return { outcome: 'written-off' };
    }
    if (decision.protective) position.pendingExit = { code: decision.code, reason: decision.reason };
    if (fill.networkFeeUsd === 0) position.unsellableSince ??= now;
    else delete position.unsellableSince;
    applyFailure(state, { id, side: 'sell', position, snapshot, fill, reason: decision.reason, config, now });
    event('sell', `SELL FAILED (paper) ${position.symbol}: ${fill.reason}. Will re-check next run.`);
    return { outcome: 'failed', why: fill.reason };
  }

  delete position.unsellableSince;
  const trade = applySell(state, { id, position, fill, reason: decision.reason, config, now });
  if (trade.closed) {
    const closed = state.positions.closed.at(-1);
    event('positionClosed', `CLOSED (paper) ${position.symbol}: ${decision.reason}. Net ${usd(closed.realisedPnlUsd)} (${pct(closed.returnPct)})`);
  } else {
    if (decision.code === 'take-profit' && !fill.partialFill) position.takeProfitDone += 1;
    if (decision.code === 'momentum') position.momentumTrimmed = true;
    if (decision.protective && fill.partialFill) position.pendingExit = { code: decision.code, reason: decision.reason };
  }
  event('sell', `SELL (paper) ${position.symbol}: ${fill.partialFill ? 'partial fill, ' : ''}received ${usd(fill.proceedsUsd)}, net ${usd(trade.realisedPnlUsd)}. ${decision.reason}`);
  return { outcome: 'sold' };
}
