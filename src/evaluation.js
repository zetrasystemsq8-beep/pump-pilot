// Judges whether a strategy is any good, using finished trades only.
// Nothing here can create profit: it only measures results and refuses to call
// a strategy proven until the evidence is strong enough.
import { costsFor } from './config.js';
import { sum } from './util.js';
import { isSuspectTrade } from './sanity.js';

const finite = (v) => typeof v === 'number' && Number.isFinite(v);
const mean = (xs) => (xs.length ? sum(xs, (x) => x) / xs.length : null);

function sampleSd(xs) {
  if (xs.length < 2) return null;
  const m = mean(xs);
  return Math.sqrt(sum(xs, (x) => (x - m) ** 2) / (xs.length - 1));
}

/**
 * Finished trades in the order they closed, each with its result after costs.
 * Under the "lab" cost setting the priority fees a real wallet pays are subtracted too,
 * so the scorecard is always judged on realistic costs.
 */
export function finishedTrades(state, config) {
  const active = costsFor(config);
  const realistic = config.costProfiles.realistic;
  const sol = state.portfolio.lastSolPriceUsd ?? config.execution.fallbackSolPriceUsd;
  const extraPerTransaction = realistic && config.costProfile !== 'realistic'
    ? Math.max(0, realistic.baseFeeSol + realistic.priorityFeeSol - active.baseFeeSol - active.priorityFeeSol) * sol
    : 0;
  const fills = new Map();
  for (const t of state.history.trades) {
    if (t.status === 'filled' && (t.side === 'buy' || t.side === 'sell')) fills.set(t.mint, (fills.get(t.mint) ?? 0) + 1);
  }
  return [...state.positions.closed]
    .filter((p) => finite(p.realisedPnlUsd) && p.initialCostUsd > 0 && !isSuspectTrade(p, config))
    .sort((a, b) => a.closedAt - b.closedAt)
    .map((p) => {
      const pnlUsd = p.realisedPnlUsd - (fills.get(p.mint) ?? 0) * extraPerTransaction;
      return {
        symbol: p.symbol, strategy: p.strategy ?? 'baseline', closedAt: p.closedAt,
        pnlUsd, rawPnlUsd: p.realisedPnlUsd, returnPct: (pnlUsd / p.initialCostUsd) * 100,
      };
    });
}

/** Closed trades whose profit came from an impossible-looking price. They stay in the history but are not counted. */
export function suspectTrades(state, config) {
  return state.positions.closed
    .filter((p) => finite(p.realisedPnlUsd) && isSuspectTrade(p, config))
    .map((p) => ({ symbol: p.symbol, pnlUsd: p.realisedPnlUsd, returnPct: p.returnPct }));
}

/** The standard measures for a list of trades. Anything that cannot be worked out is null, never zero. */
export function tradeMetrics(trades, initialBalanceUsd = 1) {
  const n = trades.length;
  const wins = trades.filter((t) => t.pnlUsd > 0);
  const losses = trades.filter((t) => t.pnlUsd <= 0);
  const grossProfitUsd = sum(wins, (t) => t.pnlUsd);
  const grossLossUsd = -sum(losses, (t) => t.pnlUsd);
  const returns = trades.map((t) => t.returnPct);
  const m = mean(returns);
  const sd = sampleSd(returns);

  let equity = initialBalanceUsd;
  let peak = equity;
  let maxDrawdownPct = 0;
  for (const t of trades) {
    equity += t.pnlUsd;
    peak = Math.max(peak, equity);
    if (peak > 0) maxDrawdownPct = Math.max(maxDrawdownPct, ((peak - equity) / peak) * 100);
  }

  return {
    count: n,
    wins: wins.length,
    losses: losses.length,
    winRatePct: n ? (wins.length / n) * 100 : null,
    netPnlUsd: sum(trades, (t) => t.pnlUsd),
    grossProfitUsd,
    grossLossUsd,
    // Profit made for every $1 lost. Null when nothing was lost yet, because "infinite" proves nothing.
    profitFactor: grossLossUsd > 0 ? grossProfitUsd / grossLossUsd : null,
    averageWinUsd: wins.length ? grossProfitUsd / wins.length : null,
    averageLossUsd: losses.length ? -grossLossUsd / losses.length : null,
    expectancyUsd: n ? sum(trades, (t) => t.pnlUsd) / n : null,
    expectancyPct: m,
    // 95% confidence: even a bad-luck sample of this size would still average at least this much.
    lowerBoundPct: n >= 2 && sd !== null ? m - 1.96 * (sd / Math.sqrt(n)) : null,
    // Per-trade ratio (average return divided by its spread), not a yearly Sharpe ratio.
    sharpeLike: sd ? m / sd : null,
    maxDrawdownPct,
  };
}

/** Earlier trades first, later trades last. The later part is the out-of-sample check. */
export function splitChronologically(trades, outOfSampleFraction) {
  const cut = Math.floor(trades.length * (1 - outOfSampleFraction));
  return { earlier: trades.slice(0, cut), later: trades.slice(cut) };
}

/** Equal-sized consecutive windows, oldest first. */
export function walkForward(trades, windows) {
  const size = Math.floor(trades.length / windows);
  if (size < 1) return [];
  return Array.from({ length: windows }, (_, i) => {
    const slice = trades.slice(i * size, i === windows - 1 ? undefined : (i + 1) * size);
    return tradeMetrics(slice);
  });
}

const check = (name, ok, detail) => ({ name, ok, detail });

/** The gate a strategy must pass before anyone even considers it for more than paper trading. */
export function promotionGate(trades, config) {
  const e = config.evaluation;
  const metrics = tradeMetrics(trades, config.initialBalanceUsd);
  const { later } = splitChronologically(trades, e.outOfSampleFraction);
  const lateMetrics = tradeMetrics(later, config.initialBalanceUsd);
  const windows = walkForward(trades, e.walkForwardWindows);
  const positiveWindows = windows.filter((w) => w.netPnlUsd > 0).length;
  const enough = metrics.count >= e.minTrades;

  const checks = [
    check('enough finished trades', enough, `${metrics.count} of the ${e.minTrades} needed`),
    check('average trade makes money after costs', metrics.expectancyUsd !== null && metrics.expectancyUsd > 0, 'average result per trade is above zero'),
    check('still positive in a bad-luck case', metrics.lowerBoundPct !== null && metrics.lowerBoundPct > 0, 'the cautious (95%) estimate of the average is above zero'),
    check('wins outweigh losses', metrics.profitFactor !== null && metrics.profitFactor >= e.minProfitFactor, `profit factor at least ${e.minProfitFactor}`),
    check('the later trades also make money', lateMetrics.count >= e.minLaterTrades && lateMetrics.expectancyUsd > 0, `the most recent ${Math.round(e.outOfSampleFraction * 100)}% of trades (at least ${e.minLaterTrades}) are profitable`),
    check('results are consistent over time', windows.length === e.walkForwardWindows && positiveWindows >= e.minPositiveWindows, `at least ${e.minPositiveWindows} of ${e.walkForwardWindows} time periods are profitable`),
    check('losses stay small', metrics.maxDrawdownPct <= e.maxDrawdownPct, `the biggest fall stays under ${e.maxDrawdownPct}%`),
  ];
  const passed = checks.every((c) => c.ok);
  let verdict;
  if (!enough) {
    verdict = `Too early to judge: ${metrics.count} finished ${metrics.count === 1 ? 'trade' : 'trades'} so far, and at least ${e.minTrades} are needed before the results mean anything.`;
  } else if (!passed) {
    verdict = `NOT PROVEN: enough trades have finished, but ${checks.filter((c) => !c.ok).length} of the ${checks.length} checks failed. Do not use real money.`;
  } else {
    verdict = 'Passes the paper-trading checks. That is still not proof of future profit and not permission for real money: practice trades cannot show how real orders would fill.';
  }
  const rawNetPnlUsd = sum(trades, (t) => t.rawPnlUsd ?? t.pnlUsd);
  return { passed, verdict, checks, metrics, later: lateMetrics, windows, rawNetPnlUsd };
}

/** Overall result plus a result for each strategy by name. */
export function evaluate(state, config) {
  const trades = finishedTrades(state, config);
  const names = [...new Set(trades.map((t) => t.strategy))].sort();
  return {
    overall: promotionGate(trades, config),
    byStrategy: Object.fromEntries(names.map((name) => [name, promotionGate(trades.filter((t) => t.strategy === name), config)])),
  };
}
