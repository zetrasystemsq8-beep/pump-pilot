import { isNum, pct } from './util.js';
import { liquidityDropPct } from './risk-manager.js';

/** Is buying justified at the current price? Returns a list of reasons against. */
export function entryBlockers({ entry, snapshot, analysis, config, now }) {
  const e = config.entry;
  const blockers = [];
  if (analysis.verdict !== 'eligible') {
    blockers.push(`score ${analysis.score} / confidence ${analysis.confidence} not eligible`);
  }
  if (analysis.ageHours === null || analysis.ageHours * 60 < config.scoring.minAgeMinutes) blockers.push('token too young or age unknown');
  if (!entry.security) blockers.push('holder and creator data unavailable');
  else if (now - entry.security.fetchedAt > config.enrichment.maxAgeForEntryMinutes * 60000) blockers.push('holder and creator data is stale');
  else {
    const needed = ['top10Pct', 'creatorPct', 'mintAuthority', 'freezeAuthority'].filter((k) => entry.security[k] === null);
    if (needed.length) blockers.push(`required safety data unknown: ${needed.join(', ')}`);
  }
  const history = entry.history ?? [];
  const old = history.filter((h) => now - h.time >= e.minObservationGapMinutes * 60000);
  if (history.length + 1 < e.minObservations || (e.minObservations > 1 && !old.length)) {
    blockers.push('still observing');
  }
  const m5 = snapshot.priceChange?.m5;
  const h1 = snapshot.priceChange?.h1;
  if (!isNum(m5) || !isNum(h1)) blockers.push('momentum data unavailable');
  else {
    if (m5 < e.minPriceChangeM5Pct) blockers.push(`falling now (${pct(m5)} in 5m)`);
    if (m5 > e.maxPriceChangeM5Pct) blockers.push(`spiking, not chasing (${pct(m5)} in 5m)`);
    if (h1 < e.minPriceChangeH1Pct) blockers.push(`weak 1h trend (${pct(h1)})`);
    if (h1 > e.maxPriceChangeH1Pct) blockers.push(`already ran too far (${pct(h1)} in 1h)`);
  }
  const last = history.at(-1);
  if (last && isNum(last.priceUsd) && (snapshot.priceUsd / last.priceUsd - 1) * 100 > e.maxPriceJumpSinceLastCheckPct) {
    blockers.push('price jumped since the last check');
  }
  const flow = snapshot.txns?.m5;
  if (isNum(flow?.buys) && isNum(flow?.sells) && flow.sells > flow.buys * 1.5 && flow.sells >= 5) {
    blockers.push('sellers currently dominate');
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

  if (change <= -x.stopLossPct) return exit('stop-loss', `stop-loss at ${pct(change)}`, 1, true);

  if (isNum(snapshot.liquidityUsd)) {
    const fromEntry = position.entryLiquidityUsd > 0
      ? ((position.entryLiquidityUsd - snapshot.liquidityUsd) / position.entryLiquidityUsd) * 100
      : 0;
    // Compare like with like: a new pool after graduation starts a new baseline.
    const recent = liquidityDropPct(snapshot, position.history) ?? 0;
    const worst = Math.max(snapshot.poolAddress === position.poolAddress ? fromEntry : 0, recent);
    if (worst >= x.liquidityDropExitPct) return exit('liquidity', `liquidity fell ${worst.toFixed(0)}%`, 1, true);
  } else if (position.unknownLiquidityCycles + 1 >= x.unknownLiquidityExitCycles) {
    return exit('liquidity-unknown', 'liquidity has been unavailable for several checks', 1, true);
  }

  // Liquidity has its own threshold above, so it is not counted twice here.
  const severe = analysis.flags.hard.filter((f) => f.code !== 'liquidity-drop');
  if (severe.length) return exit('risk', `severe risk: ${severe[0].detail}`, 1, true);

  const h1 = snapshot.txns?.h1;
  if (isNum(h1?.buys) && isNum(h1?.sells) && h1.buys + h1.sells >= x.minTxnsForSellPressure && h1.sells >= h1.buys * x.sellBuyRatioExit) {
    return exit('sell-pressure', `abnormal selling (${h1.sells} sells vs ${h1.buys} buys)`, 1, true);
  }

  const trail = x.trailingStop;
  const peakGain = (peak / position.entryPriceUsd - 1) * 100;
  if (trail.enabled && peakGain >= trail.activationPct) {
    const fromPeak = ((peak - price) / peak) * 100;
    if (fromPeak >= trail.trailPct) return exit('trailing-stop', `trailing stop: ${fromPeak.toFixed(1)}% below peak`, 1, true);
  }

  if (x.fullTakeProfitPct !== null && change >= x.fullTakeProfitPct) return exit('take-profit', `full take-profit at ${pct(change)}`);

  const level = x.takeProfitLevels[position.takeProfitDone];
  if (level && change >= level.gainPct) return exit('take-profit', `take-profit level ${position.takeProfitDone + 1} at ${pct(change)}`, level.sellFraction);

  // Score is only comparable when we have enough data to trust it.
  if (analysis.confidence >= config.scoring.minConfidence && analysis.score < x.scoreExitBelow && position.lowScoreCycles + 1 >= x.scoreExitCycles) {
    return exit('score', `quality score stayed low (${analysis.score})`, 1, true);
  }

  if (x.maxHoldingHours !== null && now - position.openedAt >= x.maxHoldingHours * 3600000) {
    return exit('max-holding', 'maximum holding period reached');
  }

  const move = snapshot.priceChange?.h1;
  const volumeFading = isNum(snapshot.volume?.m5) && isNum(snapshot.volume?.h1) && snapshot.volume.m5 * 12 < snapshot.volume.h1 * 0.5;
  if (!position.momentumTrimmed && x.momentumSellFraction > 0 && isNum(move) && move <= -x.momentumDropH1Pct && volumeFading) {
    return exit('momentum', `momentum fading (${pct(move)} in 1h on falling volume)`, x.momentumSellFraction);
  }
  return hold(`healthy enough: ${pct(change)} since entry, score ${analysis.score}`);
}
