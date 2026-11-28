import { summarise } from './portfolio.js';
import { costsFor } from './config.js';
import { usd, pct, cleanText, dayKey, sum } from './util.js';

function ranked(state, summary) {
  const all = [
    ...state.positions.closed.map((p) => ({ symbol: p.symbol, returnPct: p.returnPct, label: 'closed' })),
    ...summary.open.map((p) => ({
      symbol: p.symbol,
      label: 'open, not realised',
      returnPct: p.initialCostUsd > 0
        ? ((p.realisedPnlUsd + p.valuation.unrealisedPnlUsd) / p.initialCostUsd) * 100
        : 0,
    })),
  ];
  all.sort((a, b) => b.returnPct - a.returnPct);
  const show = (p) => (p ? `${cleanText(p.symbol, 16)} ${pct(p.returnPct)} (${p.label})` : 'none yet');
  return { best: show(all[0]), worst: show(all.at(-1)) };
}

export function buildReport(state, config, { title = 'PumpPilot report', result = null } = {}) {
  const s = summarise(state, config);
  const p = state.portfolio;
  const t = p.totals;
  const { best, worst } = ranked(state, s);
  const lines = [
    `# ${title}`,
    '',
    'PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.',
    `Cost profile: ${config.costProfile} - ${costsFor(config).description}`,
    '',
    '## Portfolio',
    `- Starting balance: ${usd(p.initialBalanceUsd)}`,
    `- Cash balance: ${usd(s.cashUsd)} (spendable ${usd(s.spendableCashUsd)})`,
    `- Total value if sold now: ${usd(s.equityUsd)} (${pct((s.equityUsd / p.initialBalanceUsd - 1) * 100)})`,
    `- Open positions: ${s.open.length}, closed: ${state.positions.closed.length}`,
    `- Open value: ${usd(s.markValueUsd)} at market price, ${usd(s.liquidationValueUsd)} after exit costs`,
    ...(s.rentLockedUsd ? [`- Rent deposits locked: ${usd(s.rentLockedUsd)}`] : []),
    '',
    '## Results',
    `- Realised P/L (net): ${usd(s.realisedPnlUsd)}`,
    `- Realised price movement (gross, before costs): ${usd(s.grossRealisedPnlUsd)}`,
    `- Unrealised P/L (not profit until sold): ${usd(s.unrealisedPnlUsd)}`,
    `- Total costs: ${usd(s.totalCostsUsd)} (platform ${usd(t.platformFeesUsd)}, network ${usd(t.networkFeesUsd)}, slippage and impact ${usd(t.slippageCostUsd)})`,
    `- Winning / losing trades: ${s.wins} / ${s.losses}, win rate ${s.winRatePct === null ? 'n/a' : `${s.winRatePct.toFixed(1)}%`}`,
    `- Average closed return: ${pct(s.averageReturnPct)}`,
    `- Maximum drawdown: ${p.maxDrawdownPct.toFixed(2)}%`,
    `- Failed transactions: ${t.failedTransactions}`,
    `- Best position: ${best}`,
    `- Worst position: ${worst}`,
  ];

  const realistic = config.costProfiles.realistic;
  if (realistic && config.costProfile !== 'realistic') {
    const sol = p.lastSolPriceUsd ?? config.execution.fallbackSolPriceUsd;
    const rent = realistic.tokenAccountRentSol * sol;
    lines.push(
      '',
      '## Reality check',
      `- Priority fees under the realistic profile would add about ${usd(t.extraRealisticFeesUsd)}`,
      `- Realised P/L after those fees: ${usd(s.realisedPnlUsd - t.extraRealisticFeesUsd)}`,
      `- A real token account also needs about ${usd(rent)} refundable rent per open position (${usd(rent * s.open.length)} for the current positions)`,
    );
  }

  const a = p.allocation;
  lines.push(
    '',
    '## Profit allocation (bookkeeping only)',
    `- Reinvest: ${usd(a.reinvestUsd)}, protected reserve: ${usd(a.protectedReserveUsd)}, operating reserve: ${usd(a.operatingReserveUsd)}`,
    '',
    '## Open positions',
  );
  if (!s.open.length) lines.push('- none');
  for (const o of s.open) {
    lines.push(`- ${cleanText(o.symbol, 16)}: price ${pct(o.valuation.priceChangePct)}, cost ${usd(o.costBasisUsd)}, unrealised ${usd(o.valuation.unrealisedPnlUsd)}, score ${o.lastScore}${o.valuation.stale ? ' [NO DATA]' : ''}${o.pendingExit ? ' [exit pending]' : ''} - ${o.mint}`);
  }

  const tokens = Object.values(state.watchlist.tokens);
  const watched = tokens.filter((x) => x.status === 'watch').sort((x, y) => y.lastScore - x.lastScore);
  lines.push('', `## Watchlist (${watched.length} watched, ${tokens.length - watched.length} still being checked)`);
  if (!watched.length) lines.push('- empty');
  for (const w of watched.slice(0, 15)) {
    lines.push(`- ${cleanText(w.symbol, 16)}: score ${w.lastScore} - ${cleanText(w.lastReason, 120)} - ${w.mint}`);
  }

  if (result) {
    lines.push('', `## This run (cycle ${result.cycle})`, `- New tokens discovered: ${result.discovered}`);
    for (const d of result.decisions.slice(0, 40)) {
      lines.push(`- ${d.action.toUpperCase()} ${cleanText(d.symbol, 16)}: ${cleanText(d.reason, 160)}`);
    }
    if (result.decisions.length > 40) lines.push(`- ...and ${result.decisions.length - 40} more decisions`);
    if (result.errors.length) {
      lines.push('', '## Warnings', ...[...new Set(result.errors)].slice(0, 15).map((e) => `- ${cleanText(e, 220)}`));
    }
  }
  lines.push('', 'Market data: GeckoTerminal, DexScreener and RugCheck.', '');
  return lines.join('\n');
}

export function buildDailyReport(state, config, date) {
  const d = state.performance.daily[date];
  if (!d) return null;
  const trades = state.history.trades.filter((t) => dayKey(t.time) === date);
  const fees = sum(trades, (t) => (t.platformFeeUsd ?? 0) + (t.networkFeeUsd ?? 0));
  const s = summarise(state, config);
  return [
    `# PumpPilot daily summary ${date} (UTC)`,
    '',
    `PAPER TRADING ONLY. Cost profile: ${config.costProfile}.`,
    '',
    `- Tokens discovered: ${d.discovered}`,
    `- Entries: ${d.entries}, positions closed: ${d.exits}`,
    `- Realised P/L that day: ${usd(d.realisedPnlUsd)}`,
    `- Fees that day: ${usd(fees)}`,
    `- Value at start / end of day: ${usd(d.startEquityUsd)} / ${usd(d.endEquityUsd)}`,
    `- Total realised P/L to date: ${usd(s.realisedPnlUsd)}`,
    `- Warnings logged: ${d.errors}`,
    '',
  ].join('\n');
}

export function shortSummary(state, config) {
  const s = summarise(state, config);
  return [
    `Value ${usd(s.equityUsd)} | cash ${usd(s.cashUsd)}`,
    `Open ${s.open.length} | closed ${state.positions.closed.length} | wins/losses ${s.wins}/${s.losses}`,
    `Realised ${usd(s.realisedPnlUsd)} | unrealised ${usd(s.unrealisedPnlUsd)}`,
    `Costs ${usd(s.totalCostsUsd)} | max drawdown ${state.portfolio.maxDrawdownPct.toFixed(2)}%`,
  ].join('\n');
}
