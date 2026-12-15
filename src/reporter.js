import { summarise } from './portfolio.js';
import { costsFor } from './config.js';
import { glossaryLines } from './glossary.js';
import { evaluate, suspectTrades } from './evaluation.js';
import { isSuspectTrade } from './sanity.js';
import { plainUsd as money, pct, cleanText, cleanSentence, dayKey, sum } from './util.js';

const WARNING_LIMIT = 15;

/** What each decision is called in the report, and how important it is (lower shows first). */
const LABELS = {
  buy: ['BOUGHT (practice)', 0],
  sell: ['SOLD (practice)', 0],
  'sell-failed': ['COULD NOT SELL (practice)', 1],
  'buy-failed': ['BUY FAILED (practice)', 1],
  'write-off': ['WRITTEN OFF', 1],
  hold: ['HOLDING', 2],
  watch: ['WATCHING', 3],
  skip: ['NOT BOUGHT', 4],
  'reject-for-now': ['SKIPPED FOR NOW', 5],
  reject: ['REJECTED FOR GOOD', 6],
};
const label = (action) => LABELS[action] ?? [action.toUpperCase(), 9];

/** Groups the many different reasons into a few easy headings. */
const GROUPS = [
  [/down \d+% from its recent high|\(liquidity\) fell/i, 'money drained out of the pool (liquidity)'],
  [/too little money in the pool/i, 'too little money in the pool (liquidity)'],
  [/too little trading/i, 'too little trading (volume)'],
  [/too few different buyers/i, 'too few buyers'],
  [/too new|waiting until/i, 'the coin is too new'],
  [/quality score/i, 'quality score too low'],
  [/wallets? holds?|creator still holds/i, 'a few wallets own too much'],
  [/cannot see|no price|waiting for information|missing/i, 'information is missing'],
];
export function reasonGroup(reason) {
  const text = String(reason ?? '');
  return GROUPS.find(([pattern]) => pattern.test(text))?.[1] ?? 'other reasons';
}

function ranked(state, summary, config) {
  const all = [
    ...state.positions.closed.filter((p) => !isSuspectTrade(p, config)).map((p) => ({
      symbol: p.symbol,
      returnPct: p.returnPct,
      // A coin that could not be sold was written off, not sold.
      label: /unable to sell|below the network fee|missing for too long/i.test(String(p.closeReason ?? '')) ? 'written off, could not be sold' : 'sold',
    })),
    ...summary.open.map((p) => ({
      symbol: p.symbol,
      label: 'still held, not locked in',
      returnPct: p.initialCostUsd > 0
        ? ((p.realisedPnlUsd + p.valuation.unrealisedPnlUsd) / p.initialCostUsd) * 100
        : 0,
    })),
  ];
  all.sort((a, b) => b.returnPct - a.returnPct);
  const show = (p) => (p ? `${cleanText(p.symbol, 16)} ${pct(p.returnPct)} (${p.label})` : 'none yet');
  return { best: show(all[0]), worst: show(all.at(-1)) };
}

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function duration(ms) {
  const minutes = Math.max(0, Math.round(ms / 60000));
  if (minutes < 90) return `${minutes} minutes`;
  const hours = minutes / 60;
  return hours < 48 ? `${hours.toFixed(1)} hours` : `${(hours / 24).toFixed(1)} days`;
}

/** Did this finished trade lose almost everything, for example because the pool was emptied? */
const lostAlmostAll = (c) => c.returnPct <= -90
  || (c.entryLiquidityUsd > 0 && c.lastLiquidityUsd !== null && c.lastLiquidityUsd <= c.entryLiquidityUsd * 0.1);

const known = (v, format) => (v === null || v === undefined ? 'not enough data yet' : format(v));
const ratio = (v) => v.toFixed(2);

/** Cash plus what is tied up in coins must equal the start plus the locked-in result. */
function booksCheck(state, s) {
  const p = state.portfolio;
  const tied = sum(state.positions.open, (x) => x.costBasisUsd + x.rentUsd);
  const expected = p.initialBalanceUsd + p.realisedPnlUsd;
  const actual = p.cashUsd + tied;
  const ok = Math.abs(expected - actual) < 1e-6;
  return `- Books check: start ${money(p.initialBalanceUsd)} plus locked-in result ${money(p.realisedPnlUsd)} should equal cash ${money(p.cashUsd)} plus ${money(tied)} still tied up in coins at their buy cost. ${ok ? 'It balances.' : 'IT DOES NOT BALANCE. Something is wrong, so please report this.'}`;
}

function scorecard(state, config) {
  const { overall, byStrategy } = evaluate(state, config);
  const m = overall.metrics;
  const lines = [
    '',
    '## Scorecard: is the strategy any good?',
    `**${overall.verdict}**`,
    `- Net result after realistic costs: ${money(m.netPnlUsd)} over ${m.count} finished ${m.count === 1 ? 'trade' : 'trades'}`,
    `- The same trades before the extra fees a real wallet would pay: ${money(overall.rawNetPnlUsd)}. Those extra fees alone cost ${money(overall.rawNetPnlUsd - m.netPnlUsd)}, which is why trades this small could never work with real money.`,
    `- Win rate: ${known(m.winRatePct, (v) => `${v.toFixed(0)}%`)} (counted after the extra real-wallet fees, so it can be lower than the win count above)`,
    `- Profit factor: ${known(m.profitFactor, ratio)} (profit made for every $1 lost; it must be well above 1)`,
    `- Average winning trade: ${known(m.averageWinUsd, money)}. Average losing trade: ${known(m.averageLossUsd, money)}`,
    `- Expectancy (average result per trade): ${known(m.expectancyUsd, money)}${m.expectancyPct === null ? '' : ` (${pct(m.expectancyPct)} of the amount spent)`}`,
    `- Cautious estimate of that average (95% sure it is at least this): ${known(m.lowerBoundPct, pct)}`,
    `- Per-trade Sharpe-like ratio: ${known(m.sharpeLike, ratio)}`,
    `- Biggest fall in value from finished trades: ${m.maxDrawdownPct.toFixed(1)}%`,
    '- Checks that must all pass before the strategy counts as proven:',
    ...overall.checks.map((c) => `  - ${c.ok ? 'passed' : 'not yet'}: ${c.name} (${c.detail})`),
  ];
  const names = Object.keys(byStrategy);
  if (names.length > 1) {
    lines.push('- Each strategy on its own:');
    for (const name of names) {
      const x = byStrategy[name].metrics;
      lines.push(`  - ${name}: ${x.count} trades, net ${money(x.netPnlUsd)}, win rate ${known(x.winRatePct, (v) => `${v.toFixed(0)}%`)}`);
    }
  }
  return lines;
}

function finishedTrades(state) {
  const closed = [...state.positions.closed].sort((a, b) => b.closedAt - a.closedAt);
  if (!closed.length) return [];
  const lines = ['', '## Finished trades (newest first)'];
  const wiped = closed.filter(lostAlmostAll).length;
  lines.push(`- ${wiped} of ${closed.length} finished ${closed.length === 1 ? 'trade' : 'trades'} lost almost everything (the coin crashed or its pool was emptied).`);
  for (const c of closed.slice(0, 15)) {
    const peak = c.entryPriceUsd > 0 && c.peakPriceUsd > 0 ? (c.peakPriceUsd / c.entryPriceUsd - 1) * 100 : null;
    const drained = c.entryLiquidityUsd > 0 && c.lastLiquidityUsd !== null && c.lastLiquidityUsd <= c.entryLiquidityUsd * 0.1;
    lines.push(
      `- ${cleanText(c.symbol, 16)}: bought with a quality score of ${c.entryScore}/100 and ${money(c.entryLiquidityUsd)} in the pool, held ${duration(c.closedAt - c.openedAt)}. `
      + `Result ${pct(c.returnPct)} (${money(c.realisedPnlUsd)}). `
      + `${peak === null ? '' : `Highest price reached: ${pct(peak)} against the buy price. `}`
      + `${drained ? 'The pool was emptied. ' : ''}How it ended: ${cleanSentence(c.closeReason ?? 'unknown', 200)}`,
    );
  }
  return lines;
}

/** A few sentences anyone can read without knowing trading words. */
function inPlainWords(state, config, s, result) {
  const p = state.portfolio;
  const closed = state.positions.closed.length;
  const change = (s.equityUsd / p.initialBalanceUsd - 1) * 100;
  const lines = [
    `- Your pretend money is **${money(s.equityUsd)}**. You started with ${money(p.initialBalanceUsd)}, so that is ${pct(change)}.`,
    s.open.length
      ? `- The bot is holding **${plural(s.open.length, 'coin')}** right now (see "Coins held" below).`
      : '- The bot is **not holding any coins** right now.',
  ];

  if (!closed && !s.open.length && !p.totals.buys) {
    lines.push('- It has **not bought anything yet**. That is normal. Most new coins fail the safety checks, and the bot is built to wait instead of forcing a trade.');
  } else if (closed) {
    lines.push(`- ${plural(closed, 'trade')} finished so far: **${s.wins} won, ${s.losses} lost**. Profit or loss locked in: ${money(s.realisedPnlUsd)}.`);
  }

  if (result) {
    const count = (...actions) => result.decisions.filter((d) => actions.includes(d.action)).length;
    const said = count('reject', 'reject-for-now', 'skip');
    lines.push(
      `- This run found **${plural(result.discovered, 'new coin')}** and made ${plural(result.decisions.length, 'decision')}: `
      + `${count('buy')} bought, ${count('sell')} sold${count('sell-failed') ? `, ${count('sell-failed')} could not be sold (nobody will buy them)` : ''}, ${count('watch')} on the watch list, ${said} said no.`,
    );
    const groups = new Map();
    for (const d of result.decisions.filter((x) => ['reject', 'reject-for-now', 'skip'].includes(x.action))) {
      const g = reasonGroup(d.reason);
      groups.set(g, (groups.get(g) ?? 0) + 1);
    }
    const top = [...groups].sort((a, b) => b[1] - a[1]).slice(0, 3);
    if (top.length) lines.push(`- The most common reasons for saying no: ${top.map(([g, n]) => `${g} (${n})`).join('; ')}.`);
    const problems = new Set(result.errors).size;
    lines.push(problems
      ? `- **${plural(problems, 'problem')} reported this run** (see "Warnings"). The bot never buys when data is missing.`
      : '- **No problems** were reported this run.');
  }

  lines.push(`- **${evaluate(state, config).overall.verdict}**`);
  return lines;
}

function suspectWarning(state, config, s) {
  const bad = suspectTrades(state, config);
  if (!bad.length) return [];
  const fake = sum(bad, (x) => x.pnlUsd);
  const names = bad.slice(0, 5).map((x) => `${cleanText(x.symbol, 16)} ${pct(x.returnPct)}`).join(', ');
  return [
    '',
    '## WARNING: some profits look fake',
    `- ${plural(bad.length, 'finished trade')} show gains that are impossible (${names}), worth ${money(fake)} on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".`,
    `- Without them, the pretend money would be about ${money(s.equityUsd - fake)}. The big total above still includes them because the old history is never rewritten.`,
    '- From now on the bot ignores impossible prices for coins it holds.',
  ];
}

export function buildReport(state, config, { title = 'PumpPilot report', result = null } = {}) {
  const s = summarise(state, config);
  const p = state.portfolio;
  const t = p.totals;
  const { best, worst } = ranked(state, s, config);
  const reserve = Math.max(0, s.cashUsd - s.spendableCashUsd);
  const lines = [
    `# ${title}`,
    '',
    '**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.',
    `Cost setting: **${config.costProfile}**. ${costsFor(config).description}`,
    ...(p.lastRunAt ? [`Last run: ${new Date(p.lastRunAt).toISOString().slice(0, 16).replace('T', ' ')} UTC. The bot has run ${plural(p.cycle, 'time')} so far.`] : []),
    ...suspectWarning(state, config, s),
    '',
    '## In plain words',
    ...inPlainWords(state, config, s, result),
    '',
    '## Your pretend money',
    `- Started with: ${money(p.initialBalanceUsd)}`,
    `- Total value if everything were sold now: ${money(s.equityUsd)} (${pct((s.equityUsd / p.initialBalanceUsd - 1) * 100)})`,
    `- Cash: ${money(s.cashUsd)}. The bot may spend ${money(s.spendableCashUsd)} of it; ${money(reserve)} is kept back as a safety reserve.`,
    `- Coins held: ${s.open.length}. Coins sold completely: ${state.positions.closed.length}.`,
    booksCheck(state, s),
    `- Value of the coins held: ${money(s.markValueUsd)} at today's prices, about ${money(s.liquidationValueUsd)} after the cost of selling.`,
    ...(s.rentLockedUsd ? [`- Refundable deposits locked up: ${money(s.rentLockedUsd)}`] : []),
    '',
    '## How the trades went',
  ];

  if (!state.positions.closed.length && !s.open.length) {
    lines.push('- No trades yet.');
  } else {
    lines.push(
      `- Profit or loss locked in (after costs): ${money(s.realisedPnlUsd)}`,
      `- Profit or loss only on paper (coins not sold yet): ${money(s.unrealisedPnlUsd)}. This is not real profit until the coin is sold.`,
      `- Costs paid so far: ${money(s.totalCostsUsd)} (platform fees ${money(t.platformFeesUsd)}, network fees ${money(t.networkFeesUsd)}, price slippage ${money(t.slippageCostUsd)})`,
      `- Trades won / lost: ${s.wins} / ${s.losses}${s.winRatePct === null ? '' : ` (${s.winRatePct.toFixed(0)}% won)`}`,
      `- Average result per finished trade: ${pct(s.averageReturnPct)}`,
      `- Biggest fall from the highest value: ${p.maxDrawdownPct.toFixed(2)}%`,
      `- Trades that failed to go through: ${t.failedTransactions}`,
      `- Best coin: ${best}`,
      `- Worst coin: ${worst}`,
    );
  }

  lines.push(...scorecard(state, config), ...finishedTrades(state));

  const realistic = config.costProfiles.realistic;
  if (realistic && config.costProfile !== 'realistic') {
    const sol = p.lastSolPriceUsd ?? config.execution.fallbackSolPriceUsd;
    const rent = realistic.tokenAccountRentSol * sol;
    lines.push(
      '',
      '## If this were real money',
      `- Real trades pay extra network fees. Here that would add about ${money(t.extraRealisticFeesUsd)}, leaving ${money(s.realisedPnlUsd - t.extraRealisticFeesUsd)} locked in.`,
      `- Each coin also needs a refundable deposit of about ${money(rent)} on the real network. That is far more than the ${money(config.sizing.targetPositionUsd)} spent on one coin, which is why tiny real trades do not work.`,
    );
  }

  const a = p.allocation;
  lines.push(
    '',
    '## How any profit would be split (bookkeeping only, no money moves)',
    `- Reinvested: ${money(a.reinvestUsd)}. Protected reserve: ${money(a.protectedReserveUsd)}. Running costs: ${money(a.operatingReserveUsd)}.`,
    '',
    '## Coins held right now',
  );
  if (!s.open.length) lines.push('- none');
  for (const o of s.open) {
    const flags = `${o.valuation.stale ? ' (price data missing)' : ''}${o.pendingExit ? ' (selling is being retried)' : ''}`;
    lines.push(`- ${cleanText(o.symbol, 16)}: price ${pct(o.valuation.priceChangePct)} since the buy, spent ${money(o.costBasisUsd)}, paper profit or loss ${money(o.valuation.unrealisedPnlUsd)}, quality score ${o.lastScore}/100${flags} - ${o.mint}`);
  }

  const tokens = Object.values(state.watchlist.tokens);
  const watched = tokens.filter((x) => x.status === 'watch').sort((x, y) => y.lastScore - x.lastScore);
  lines.push(
    '',
    '## Watch list',
    `${plural(watched.length, 'coin')} on the watch list (passed the first checks, waiting for a good moment to buy). ${tokens.length - watched.length} more are still being checked.`,
  );
  if (!watched.length) lines.push('- empty');
  for (const w of watched.slice(0, 15)) {
    lines.push(`- ${cleanText(w.symbol, 16)}: quality score ${w.lastScore}/100. Why not bought yet: ${cleanSentence(w.lastReason, 200)} - ${w.mint}`);
  }

  if (result) {
    const ordered = [...result.decisions].sort((x, y) => label(x.action)[1] - label(y.action)[1]);
    lines.push('', `## What happened this run (run number ${result.cycle})`, `- New coins found: ${result.discovered}`);
    for (const d of ordered.slice(0, 40)) {
      lines.push(`- ${label(d.action)[0]} ${cleanText(d.symbol, 16)}: ${cleanSentence(d.reason, 260)}`);
    }
    if (ordered.length > 40) lines.push(`- ...and ${ordered.length - 40} more decisions`);
    if (result.errors.length) {
      lines.push('', '## Warnings (problems the bot ran into)', ...[...new Set(result.errors)].slice(0, WARNING_LIMIT).map((e) => `- ${cleanSentence(e, 220)}`));
    }
  }

  lines.push('', '## Words explained', ...glossaryLines(config), '', 'Data comes from GeckoTerminal, DexScreener and GoPlus.', '');
  return lines.join('\n');
}

export function buildDailyReport(state, config, date) {
  const d = state.performance.daily[date];
  if (!d) return null;
  const trades = state.history.trades.filter((t) => dayKey(t.time) === date);
  const fees = sum(trades, (t) => (t.platformFeeUsd ?? 0) + (t.networkFeeUsd ?? 0));
  const s = summarise(state, config);
  return [
    `# PumpPilot daily summary for ${date} (UTC)`,
    '',
    `PRACTICE ONLY (PAPER TRADING ONLY). Cost setting: ${config.costProfile}.`,
    '',
    `- New coins found: ${d.discovered}`,
    `- Coins bought: ${d.entries}. Coins sold completely: ${d.exits}.`,
    `- Profit or loss locked in that day: ${money(d.realisedPnlUsd)}`,
    `- Fees that day: ${money(fees)}`,
    `- Total value at the start and end of the day: ${money(d.startEquityUsd)} and ${money(d.endEquityUsd)}`,
    `- Profit or loss locked in so far, in total: ${money(s.realisedPnlUsd)}`,
    `- Problems logged: ${d.errors}`,
    '',
  ].join('\n');
}

export function shortSummary(state, config) {
  const s = summarise(state, config);
  return [
    `Total value ${money(s.equityUsd)} | cash ${money(s.cashUsd)}`,
    `Coins held ${s.open.length} | finished ${state.positions.closed.length} | won ${s.wins}, lost ${s.losses}`,
    `Locked in ${money(s.realisedPnlUsd)} | on paper ${money(s.unrealisedPnlUsd)}`,
    `Costs ${money(s.totalCostsUsd)} | biggest fall ${state.portfolio.maxDrawdownPct.toFixed(2)}%`,
  ].join('\n');
}
