import { isNum, pct } from './util.js';
import { liquidityDropPct } from './risk-manager.js';

const GAP_TEXT = {
  'no-holder-list': 'the data provider has not published the list of biggest holders for this coin yet',
  unreadable: "the provider's holder list could not be read",
  disagree: "the provider's holder numbers contradict each other",
};

const SAFETY_NAMES = {
  top10Pct: 'share held by the top 10 wallets',
  creatorPct: "the creator's share",
  mintAuthority: 'whether more coins can be created',
  freezeAuthority: 'whether coins can be frozen',
};

/** Is buying justified at the current price? Returns a list of reasons against. */
export function entryBlockers({ entry, snapshot, analysis, config, now }) {
  const e = config.entry;
  const blockers = [];
  if (analysis.verdict !== 'eligible') {
    blockers.push(`quality score ${analysis.score}/100 (a buy needs ${config.scoring.entryScore}+ and at least ${Math.round(config.scoring.minConfidence * 100)}% of the data visible; it can see ${Math.round(analysis.confidence * 100)}%)`);
  }
  if (analysis.ageHours === null || analysis.ageHours * 60 < config.scoring.minAgeMinutes) blockers.push(`coin is too new or its age is unknown (the bot waits until it is ${config.scoring.minAgeMinutes} minutes old)`);
  if (!entry.security) blockers.push('no information yet on who owns the coin and who created it');
  else if (now - entry.security.fetchedAt > config.enrichment.maxAgeForEntryMinutes * 60000) blockers.push('the information on who owns the coin is too old');
  else {
    const needed = ['top10Pct', 'creatorPct', 'mintAuthority', 'freezeAuthority'].filter((k) => entry.security[k] === null);
    const why = needed.includes('top10Pct') && GAP_TEXT[entry.security.holderGap] ? ` (${GAP_TEXT[entry.security.holderGap]})` : '';
    if (needed.length) blockers.push(`missing safety facts: ${needed.map((k) => SAFETY_NAMES[k]).join(', ')}${why}`);
  }
  const history = entry.history ?? [];
  const old = history.filter((h) => now - h.time >= e.minObservationGapMinutes * 60000);
  if (history.length + 1 < e.minObservations || (e.minObservations > 1 && !old.length)) {
    blockers.push('still observing: needs a few checks, a few minutes apart, before it buys');
  }
  const m5 = snapshot.priceChange?.m5;
  const h1 = snapshot.priceChange?.h1;
  if (!isNum(m5) || !isNum(h1)) blockers.push('no price-movement data yet');
  else {
    if (m5 < e.minPriceChangeM5Pct) blockers.push(`price is falling right now (${pct(m5)} in the last 5 minutes)`);
    if (m5 > e.maxPriceChangeM5Pct) blockers.push(`price is spiking (${pct(m5)} in 5 minutes), and the bot does not chase sudden jumps`);
    if (h1 < e.minPriceChangeH1Pct) blockers.push(`price has been weak over the last hour (${pct(h1)})`);
    if (h1 > e.maxPriceChangeH1Pct) blockers.push(`price already rose a lot in the last hour (${pct(h1)}), so it is probably too late`);
  }
  const last = history.at(-1);
  if (last && isNum(last.priceUsd) && (snapshot.priceUsd / last.priceUsd - 1) * 100 > e.maxPriceJumpSinceLastCheckPct) {
    blockers.push('price jumped since the last check');
  }
  // A coin far above its own recent low has usually already had its move: many losses began right after such a buy.
  const lows = history.map((h) => h.priceUsd).filter((p) => isNum(p) && p > 0);
  if (lows.length && isNum(snapshot.priceUsd) && e.maxAboveRecentLowPct !== undefined) {
    const up = (snapshot.priceUsd / Math.min(...lows) - 1) * 100;
    if (up > e.maxAboveRecentLowPct) blockers.push(`price is already ${up.toFixed(0)}% above its lowest recent level, so the bot does not chase it`);
  }
  const flow = snapshot.txns?.m5;
  if (isNum(flow?.buys) && isNum(flow?.sells) && flow.sells > flow.buys * 1.5 && flow.sells >= 5) {
    blockers.push('more people are selling than buying right now');
  }
  return blockers;
}

const exit = (code, reason, fraction = 1, protective = false) => ({ action: 'sell', code, reason, fraction, protective });
const hold = (reason) => ({ action: 'hold', code: 'hold', reason, fraction: 0, protective: false });

/**
 * Decide what to do with an open position given fresh data. Ordered by urgency.
 * Time alone never triggers a sale unless maxHoldingHours is configured.
 */
export function evaluateExit({ position, snapshot, analysis, config, now }) {
  const x = config.exit;
  const price = snapshot.priceUsd;
  const change = (price / position.entryPriceUsd - 1) * 100;
  const peak = Math.max(position.peakPriceUsd, price);

  // A protective exit that failed earlier is retried until it goes through.
  if (position.pendingExit) return exit(position.pendingExit.code, position.pendingExit.reason, 1, true);

  if (change <= -x.stopLossPct) return exit('stop-loss', `stop-loss: the price fell ${Math.abs(change).toFixed(1)}% below the buy price`, 1, true);

  if (isNum(snapshot.liquidityUsd)) {
    const fromEntry = position.entryLiquidityUsd > 0
      ? ((position.entryLiquidityUsd - snapshot.liquidityUsd) / position.entryLiquidityUsd) * 100
      : 0;
    // Compare like with like: a new pool after graduation starts a new baseline.
    const recent = liquidityDropPct(snapshot, position.history) ?? 0;
    const worst = Math.max(snapshot.poolAddress === position.poolAddress ? fromEntry : 0, recent);
    if (worst >= x.liquidityDropExitPct) return exit('liquidity', `money in the pool (liquidity) fell ${worst.toFixed(0)}%, so the bot is getting out`, 1, true);
  } else if (position.unknownLiquidityCycles + 1 >= x.unknownLiquidityExitCycles) {
    return exit('liquidity-unknown', 'the pool money (liquidity) could not be seen for several checks in a row, so the bot is getting out', 1, true);
  }

  // Liquidity has its own threshold above, so it is not counted twice here.
  const severe = analysis.flags.hard.filter((f) => f.code !== 'liquidity-drop');
  if (severe.length) return exit('risk', `serious warning sign: ${severe[0].detail}`, 1, true);

  const h1 = snapshot.txns?.h1;
  if (isNum(h1?.buys) && isNum(h1?.sells) && h1.buys + h1.sells >= x.minTxnsForSellPressure && h1.sells >= h1.buys * x.sellBuyRatioExit) {
    return exit('sell-pressure', `heavy selling: ${h1.sells} sales against ${h1.buys} purchases in the last hour`, 1, true);
  }

  const trail = x.trailingStop;
  const peakGain = (peak / position.entryPriceUsd - 1) * 100;
  if (trail.enabled && peakGain >= trail.activationPct) {
    const fromPeak = ((peak - price) / peak) * 100;
    if (fromPeak >= trail.trailPct) return exit('trailing-stop', `trailing stop: the price fell ${fromPeak.toFixed(1)}% from its highest point since the buy`, 1, true);
  }

  if (x.fullTakeProfitPct !== null && change >= x.fullTakeProfitPct) return exit('take-profit', `take-profit: the price is ${pct(change)} above the buy price, so everything is sold`);

  const level = x.takeProfitLevels[position.takeProfitDone];
  if (level && change >= level.gainPct) return exit('take-profit', `take-profit level ${position.takeProfitDone + 1}: the price is ${pct(change)} above the buy price, so part is sold to lock in the gain`, level.sellFraction);

  // Score is only comparable when we have enough data to trust it.
  if (analysis.confidence >= config.scoring.minConfidence && analysis.score < x.scoreExitBelow && position.lowScoreCycles + 1 >= x.scoreExitCycles) {
    return exit('score', `the quality score stayed low (${analysis.score}/100) for several checks`, 1, true);
  }

  if (x.maxHoldingHours !== null && now - position.openedAt >= x.maxHoldingHours * 3600000) {
    return exit('max-holding', 'held for the maximum time allowed');
  }

  const move = snapshot.priceChange?.h1;
  const volumeFading = isNum(snapshot.volume?.m5) && isNum(snapshot.volume?.h1) && snapshot.volume.m5 * 12 < snapshot.volume.h1 * 0.5;
  if (!position.momentumTrimmed && x.momentumSellFraction > 0 && isNum(move) && move <= -x.momentumDropH1Pct && volumeFading) {
    return exit('momentum', `buying interest is fading (${pct(move)} in the last hour while trading dries up), so part is sold`, x.momentumSellFraction);
  }
  return hold(`keeping it: ${pct(change)} since the buy, quality score ${analysis.score}/100`);
}
