// Accounting rule, checked after every run and on every load:
//   cash + rent deposits + cost of open positions = initial balance + realised P/L
import { round, sum, isNum, dayKey } from './util.js';
import { liquidationValue } from './simulator.js';

export function newPortfolio(config, now) {
  const initial = config.initialBalanceUsd;
  return {
    initialBalanceUsd: initial,
    cashUsd: initial,
    realisedPnlUsd: 0,
    grossRealisedPnlUsd: 0,
    totals: {
      platformFeesUsd: 0, networkFeesUsd: 0, slippageCostUsd: 0,
      failedTransactions: 0, buys: 0, sells: 0, extraRealisticFeesUsd: 0,
    },
    allocation: { allocatedUpToUsd: 0, reinvestUsd: 0, protectedReserveUsd: 0, operatingReserveUsd: 0 },
    equityUsd: initial,
    peakEquityUsd: initial,
    maxDrawdownPct: 0,
    lastSolPriceUsd: null,
    createdAt: now,
    lastRunAt: null,
    cycle: 0,
  };
}

export function dayStats(performance, now) {
  const key = dayKey(now);
  performance.daily[key] ??= {
    entries: 0, exits: 0, realisedPnlUsd: 0, discovered: 0, startEquityUsd: null, endEquityUsd: null, errors: 0,
  };
  return performance.daily[key];
}

/** Cash that may be used for new buys: protected and operating reserves are off limits. */
export function spendableCash(portfolio, config) {
  const a = portfolio.allocation;
  const locked = Math.max(config.sizing.cashFloorUsd, a.protectedReserveUsd + a.operatingReserveUsd);
  return Math.max(0, round(portfolio.cashUsd - locked));
}

export const deployedUsd = (positions) => round(sum(positions.open, (p) => p.costBasisUsd));

function recordCosts(portfolio, fill, config) {
  const t = portfolio.totals;
  t.platformFeesUsd = round(t.platformFeesUsd + (fill.platformFeeUsd ?? 0));
  t.networkFeesUsd = round(t.networkFeesUsd + (fill.networkFeeUsd ?? 0));
  t.slippageCostUsd = round(t.slippageCostUsd + (fill.slippageCostUsd ?? 0));
  // Track what the "realistic" profile's priority fee would have added.
  const active = config.costProfiles[config.costProfile];
  const realistic = config.costProfiles.realistic;
  if (realistic && fill.networkFeeUsd > 0 && portfolio.lastSolPriceUsd !== undefined) {
    const sol = portfolio.lastSolPriceUsd ?? config.execution.fallbackSolPriceUsd;
    const extra = Math.max(0, realistic.baseFeeSol + realistic.priorityFeeSol - active.baseFeeSol - active.priorityFeeSol);
    t.extraRealisticFeesUsd = round(t.extraRealisticFeesUsd + extra * sol);
  }
}

function assertNewTrade(history, id) {
  if (history.trades.some((t) => t.id === id)) throw new Error(`duplicate trade id ${id}`);
}

function addRealised(state, amount, now) {
  state.portfolio.realisedPnlUsd = round(state.portfolio.realisedPnlUsd + amount);
  const day = dayStats(state.performance, now);
  day.realisedPnlUsd = round(day.realisedPnlUsd + amount);
}

/** A failed transaction: only the network fee is lost. */
export function applyFailure(state, { id, side, position, snapshot, fill, reason, config, now }) {
  assertNewTrade(state.history, id);
  const fee = Math.min(fill.networkFeeUsd ?? 0, state.portfolio.cashUsd);
  state.portfolio.cashUsd = round(state.portfolio.cashUsd - fee);
  state.portfolio.totals.failedTransactions += 1;
  recordCosts(state.portfolio, { networkFeeUsd: fee }, config);
  addRealised(state, -fee, now);
  if (position) {
    position.realisedPnlUsd = round(position.realisedPnlUsd - fee);
    position.failedFeesUsd = round(position.failedFeesUsd + fee);
  }
  const trade = {
    id, time: now, side, status: 'failed', mint: position?.mint ?? snapshot?.mint,
    symbol: position?.symbol ?? snapshot?.symbol, reason, failure: fill.reason,
    networkFeeUsd: fee, realisedPnlUsd: -fee,
  };
  state.history.trades.push(trade);
  return trade;
}

export function applyBuy(state, { id, snapshot, fill, analysis, reason, config, now }) {
  assertNewTrade(state.history, id);
  const { portfolio, positions } = state;
  if (positions.open.some((p) => p.mint === snapshot.mint)) throw new Error(`position already open for ${snapshot.mint}`);
  const cashOut = round(fill.costUsd + fill.rentUsd);
  if (cashOut > portfolio.cashUsd + 1e-9) throw new Error('insufficient cash');
  portfolio.cashUsd = round(portfolio.cashUsd - cashOut);
  portfolio.totals.buys += 1;
  recordCosts(portfolio, fill, config);

  const position = {
    id, mint: snapshot.mint, symbol: snapshot.symbol, name: snapshot.name,
    poolAddress: snapshot.poolAddress, dex: snapshot.dex, openedAt: now,
    entryPriceUsd: fill.midPriceUsd, entryFillPriceUsd: fill.fillPriceUsd,
    entryLiquidityUsd: snapshot.liquidityUsd, entryScore: analysis.score,
    initialQuantity: fill.quantity, quantity: fill.quantity,
    initialCostUsd: fill.costUsd, costBasisUsd: fill.costUsd, rentUsd: fill.rentUsd,
    realisedPnlUsd: 0, failedFeesUsd: 0,
    lastPriceUsd: snapshot.priceUsd, lastLiquidityUsd: snapshot.liquidityUsd, peakPriceUsd: snapshot.priceUsd,
    lastScore: analysis.score, lastSeenAt: now, missedCycles: 0, lowScoreCycles: 0, unknownLiquidityCycles: 0,
    takeProfitDone: 0, momentumTrimmed: false, pendingExit: null,
    // Named so results before and after the no-chase rules can be compared in the scorecard.
    strategy: 'no-chase-v1',
    security: null, history: [],
  };
  positions.open.push(position);
  dayStats(state.performance, now).entries += 1;
  state.history.trades.push({
    id, time: now, side: 'buy', status: 'filled', mint: position.mint, symbol: position.symbol, reason,
    quantity: fill.quantity, midPriceUsd: fill.midPriceUsd, fillPriceUsd: fill.fillPriceUsd,
    notionalUsd: fill.notionalUsd, cashOutUsd: cashOut, rentUsd: fill.rentUsd,
    platformFeeUsd: fill.platformFeeUsd, networkFeeUsd: fill.networkFeeUsd,
    slippageCostUsd: fill.slippageCostUsd, score: analysis.score,
  });
  return position;
}

export function applySell(state, { id, position, fill, reason, config, now }) {
  assertNewTrade(state.history, id);
  const { portfolio, positions } = state;
  const fraction = Math.min(1, fill.quantity / position.quantity);
  const closing = fraction >= 1 - 1e-9;
  const basis = closing ? position.costBasisUsd : round(position.costBasisUsd * fraction);
  const pnl = round(fill.proceedsUsd - basis);
  // Gross = price movement only. Net = after slippage, impact and all fees.
  const gross = round(fill.grossMidUsd - fill.quantity * position.entryPriceUsd);
  const rentBack = closing ? position.rentUsd : 0;

  portfolio.cashUsd = round(portfolio.cashUsd + fill.proceedsUsd + rentBack);
  portfolio.grossRealisedPnlUsd = round(portfolio.grossRealisedPnlUsd + gross);
  portfolio.totals.sells += 1;
  recordCosts(portfolio, fill, config);
  addRealised(state, pnl, now);

  position.quantity = closing ? 0 : position.quantity - fill.quantity;
  position.costBasisUsd = closing ? 0 : round(position.costBasisUsd - basis);
  position.realisedPnlUsd = round(position.realisedPnlUsd + pnl);
  if (closing) position.rentUsd = 0;

  const trade = {
    id, time: now, side: 'sell', status: 'filled', mint: position.mint, symbol: position.symbol, reason,
    quantity: fill.quantity, midPriceUsd: fill.midPriceUsd, fillPriceUsd: fill.fillPriceUsd,
    proceedsUsd: fill.proceedsUsd, costBasisUsd: basis, grossPnlUsd: gross, realisedPnlUsd: pnl,
    platformFeeUsd: fill.platformFeeUsd, networkFeeUsd: fill.networkFeeUsd,
    slippageCostUsd: fill.slippageCostUsd, partialFill: fill.partialFill, closed: closing,
  };
  state.history.trades.push(trade);
  if (closing) closePosition(state, position, reason, now);
  allocateProfits(portfolio, config);
  return trade;
}

function closePosition(state, position, reason, now) {
  const { positions } = state;
  positions.open = positions.open.filter((p) => p !== position);
  const { history, security, pendingExit, unsellableSince, ...rest } = position;
  positions.closed.push({
    ...rest,
    closedAt: now,
    closeReason: reason,
    returnPct: position.initialCostUsd > 0 ? round((position.realisedPnlUsd / position.initialCostUsd) * 100, 6) : 0,
  });
  dayStats(state.performance, now).exits += 1;
}

/** Give up on a position whose market has vanished: the remaining cost is a realised loss. */
export function writeOff(state, { id, position, reason, config, now }) {
  assertNewTrade(state.history, id);
  const loss = position.costBasisUsd;
  const gross = round(-position.quantity * position.entryPriceUsd);
  state.portfolio.grossRealisedPnlUsd = round(state.portfolio.grossRealisedPnlUsd + gross);
  addRealised(state, -loss, now);
  position.realisedPnlUsd = round(position.realisedPnlUsd - loss);
  position.costBasisUsd = 0;
  position.quantity = 0;
  // The rent deposit is assumed lost too: the token account cannot be closed while it holds tokens.
  const lostRent = position.rentUsd;
  if (lostRent > 0) {
    addRealised(state, -lostRent, now);
    position.realisedPnlUsd = round(position.realisedPnlUsd - lostRent);
    position.rentUsd = 0;
  }
  const trade = {
    id, time: now, side: 'write-off', status: 'filled', mint: position.mint, symbol: position.symbol,
    reason, realisedPnlUsd: round(-loss - lostRent), closed: true,
  };
  state.history.trades.push(trade);
  closePosition(state, position, reason, now);
  allocateProfits(state.portfolio, config);
  return trade;
}

/**
 * Split new realised profit (above the previous high-water mark, so earlier
 * losses are recovered first). Bookkeeping only: nothing moves anywhere.
 */
export function allocateProfits(portfolio, config) {
  const a = portfolio.allocation;
  const fresh = round(portfolio.realisedPnlUsd - a.allocatedUpToUsd);
  if (fresh <= 0) return;
  const p = config.profitAllocation;
  a.protectedReserveUsd = round(a.protectedReserveUsd + (fresh * p.protectedReservePct) / 100);
  a.operatingReserveUsd = round(a.operatingReserveUsd + (fresh * p.operatingReservePct) / 100);
  a.reinvestUsd = round(a.reinvestUsd + (fresh * p.reinvestPct) / 100);
  a.allocatedUpToUsd = portfolio.realisedPnlUsd;
}

export function positionValuation(position, config, solPriceUsd) {
  const stale = position.missedCycles >= config.exit.staleAfterMissedCycles;
  // Stale or unsellable positions are valued at zero: missing data is not good news.
  const liquidation = stale ? 0 : liquidationValue({
    quantity: position.quantity, priceUsd: position.lastPriceUsd,
    liquidityUsd: position.lastLiquidityUsd, config, solPriceUsd,
  });
  const mark = stale || !isNum(position.lastPriceUsd) ? 0 : round(position.quantity * position.lastPriceUsd);
  return {
    stale,
    markValueUsd: mark,
    liquidationValueUsd: liquidation,
    unrealisedPnlUsd: round(liquidation - position.costBasisUsd),
    priceChangePct: isNum(position.lastPriceUsd) ? (position.lastPriceUsd / position.entryPriceUsd - 1) * 100 : null,
  };
}

export function summarise(state, config) {
  const { portfolio, positions } = state;
  const open = positions.open.map((p) => ({ ...p, valuation: positionValuation(p, config, portfolio.lastSolPriceUsd) }));
  const liquidation = round(sum(open, (p) => p.valuation.liquidationValueUsd));
  const rent = round(sum(open, (p) => p.rentUsd));
  const closed = positions.closed;
  const wins = closed.filter((p) => p.realisedPnlUsd > 0).length;
  return {
    equityUsd: round(portfolio.cashUsd + rent + liquidation),
    cashUsd: portfolio.cashUsd,
    spendableCashUsd: spendableCash(portfolio, config),
    rentLockedUsd: rent,
    deployedUsd: deployedUsd(positions),
    markValueUsd: round(sum(open, (p) => p.valuation.markValueUsd)),
    liquidationValueUsd: liquidation,
    unrealisedPnlUsd: round(sum(open, (p) => p.valuation.unrealisedPnlUsd)),
    realisedPnlUsd: portfolio.realisedPnlUsd,
    grossRealisedPnlUsd: portfolio.grossRealisedPnlUsd,
    totalCostsUsd: round(portfolio.totals.platformFeesUsd + portfolio.totals.networkFeesUsd + portfolio.totals.slippageCostUsd),
    wins,
    losses: closed.length - wins,
    winRatePct: closed.length ? (wins / closed.length) * 100 : null,
    averageReturnPct: closed.length ? sum(closed, (p) => p.returnPct) / closed.length : null,
    open,
  };
}

export function updateEquity(state, config, now) {
  const summary = summarise(state, config);
  const p = state.portfolio;
  p.equityUsd = summary.equityUsd;
  p.peakEquityUsd = Math.max(p.peakEquityUsd, summary.equityUsd);
  const drawdown = p.peakEquityUsd > 0 ? ((p.peakEquityUsd - summary.equityUsd) / p.peakEquityUsd) * 100 : 0;
  p.maxDrawdownPct = round(Math.max(p.maxDrawdownPct, drawdown), 6);
  const day = dayStats(state.performance, now);
  day.startEquityUsd ??= summary.equityUsd;
  day.endEquityUsd = summary.equityUsd;
  return summary;
}

export function checkInvariant(state) {
  const { portfolio, positions } = state;
  const left = portfolio.cashUsd + sum(positions.open, (p) => p.costBasisUsd + p.rentUsd);
  const right = portfolio.initialBalanceUsd + portfolio.realisedPnlUsd;
  if (portfolio.cashUsd < -1e-9) throw new Error('accounting error: negative cash');
  if (Math.abs(left - right) > 1e-6) throw new Error(`accounting error: books do not balance (${left} vs ${right})`);
  const mints = positions.open.map((p) => p.mint);
  if (new Set(mints).size !== mints.length) throw new Error('accounting error: duplicate open position');
  const ids = state.history.trades.map((t) => t.id);
  if (new Set(ids).size !== ids.length) throw new Error('accounting error: duplicate trade id');
}
