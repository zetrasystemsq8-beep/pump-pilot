import { isNum, scale, clamp, round, plainUsd } from './util.js';
import { assessRisk } from './risk-manager.js';

/**
 * Score a token out of 100. A component only counts toward "confidence" for the
 * parts whose data exists; missing data earns zero points.
 * Each part is [share of the component, value 0..1 or null when unknown].
 */
function component(weight, parts) {
  let points = 0;
  let known = 0;
  for (const [share, value] of parts) {
    if (value === null) continue;
    known += share;
    points += share * value;
  }
  return { points: round(weight * points, 4), max: weight, coverage: round(known, 4) };
}

const when = (condition, fn) => (condition ? fn() : null);

export function analyzeToken({ snapshot, security = null, history = [], config }) {
  const s = config.scoring;
  const r = config.risk;
  const w = s.weights;
  const h1 = snapshot.txns?.h1 ?? {};
  const ageHours = isNum(snapshot.createdAt) ? Math.max(0, snapshot.observedAt - snapshot.createdAt) / 3600000 : null;
  const sec = security ?? {};

  const components = {
    liquidity: component(w.liquidity, [
      [1, when(isNum(snapshot.liquidityUsd), () => scale(snapshot.liquidityUsd, s.minLiquidityUsd * 0.5, s.fullLiquidityUsd))],
    ]),
    volume: component(w.volume, [
      [1, when(isNum(snapshot.volume?.h1), () => scale(snapshot.volume.h1, s.minVolumeH1Usd * 0.5, s.fullVolumeH1Usd))],
    ]),
    buyers: component(w.buyers, [
      [0.7, when(isNum(h1.buyers), () => scale(h1.buyers, s.minBuyersH1 * 0.5, s.fullBuyersH1))],
      // Healthy flow: more buys than sells, but not a one-sided market.
      [0.3, when(isNum(h1.buys) && isNum(h1.sells) && h1.buys + h1.sells > 0, () => {
        const share = h1.buys / (h1.buys + h1.sells);
        return share <= 0.75 ? scale(share, 0.4, 0.55) : scale(share, 0.95, 0.75);
      })],
    ]),
    holders: component(w.holders, [
      [0.5, when(isNum(sec.top10Pct), () => scale(sec.top10Pct, r.maxTop10Pct, r.idealTop10Pct))],
      [0.25, when(isNum(sec.largestHolderPct), () => scale(sec.largestHolderPct, r.maxSingleHolderPct, r.maxSingleHolderPct / 3))],
      [0.25, when(isNum(sec.holderCount), () => scale(sec.holderCount, r.minHolders, r.fullHolders))],
    ]),
    momentumAge: component(w.momentumAge, [
      [0.6, when(isNum(snapshot.priceChange?.h1), () => {
        const c = snapshot.priceChange.h1;
        return c <= 60 ? scale(c, -15, 10) : scale(c, 300, 60);
      })],
      [0.4, when(ageHours !== null, () => {
        if (ageHours * 60 < s.minAgeMinutes) return 0;
        return ageHours <= s.idealMaxAgeHours ? 1 : 0.5 + 0.5 * scale(ageHours, config.discovery.maxTokenAgeHours, s.idealMaxAgeHours);
      })],
    ]),
    creatorRisk: component(w.creatorRisk, [
      [0.5, when(isNum(sec.creatorPct), () => scale(sec.creatorPct, r.maxCreatorPct, r.idealCreatorPct))],
      [0.2, when(typeof sec.mintAuthority === 'boolean', () => (sec.mintAuthority ? 0 : 1))],
      [0.2, when(typeof sec.freezeAuthority === 'boolean', () => (sec.freezeAuthority ? 0 : 1))],
      [0.1, when(Array.isArray(sec.risks) && sec.source !== 'geckoterminal-info', () =>
        (sec.risks.some((x) => x.level === 'danger') ? 0 : 1))],
    ]),
  };

  const flags = assessRisk(snapshot, security, history, config);
  const raw = Object.values(components).reduce((a, c) => a + c.points, 0);
  const confidence = round(Object.values(components).reduce((a, c) => a + c.coverage * c.max, 0) / 100, 4);
  const score = round(clamp(raw - flags.soft.length * s.softFlagPenalty, 0, 100), 2);
  // 0 = no known risk, 1 = very risky or unknown. Used for position sizing.
  const creatorSafety = components.creatorRisk.points / (w.creatorRisk || 1);
  const holderSafety = components.holders.points / (w.holders || 1);
  const riskScore = round(clamp(1 - (creatorSafety + holderSafety) / 2 + flags.soft.length * 0.15 + (flags.hard.length ? 1 : 0), 0, 1), 4);

  const missing = Object.entries(components).filter(([, c]) => c.coverage < 1).map(([name]) => name);
  let verdict = score >= s.entryScore ? 'eligible' : score >= s.watchScore ? 'watch' : 'reject';
  if (verdict === 'eligible' && confidence < s.minConfidence) verdict = 'watch';
  if (flags.hard.length) verdict = 'reject';

  return { score, confidence, riskScore, verdict, components, flags, missing, ageHours };
}

/** Cheap check that avoids spending API budget on obviously unsuitable tokens. */
export function prefilter(snapshot, config) {
  const s = config.scoring;
  if (!isNum(snapshot.priceUsd)) return 'no price available yet';
  if (!isNum(snapshot.liquidityUsd)) return "cannot see how much money is in the coin's pool (liquidity)";
  if (snapshot.liquidityUsd < s.minLiquidityUsd) return `too little money in the pool (liquidity): ${plainUsd(snapshot.liquidityUsd)}, the bot needs at least ${plainUsd(s.minLiquidityUsd)}`;
  if (!isNum(snapshot.volume?.h1)) return 'cannot see how much of the coin was traded in the last hour (volume)';
  if (snapshot.volume.h1 < s.minVolumeH1Usd) return `too little trading in the last hour (volume): ${plainUsd(snapshot.volume.h1)}, the bot needs at least ${plainUsd(s.minVolumeH1Usd)}`;
  const buyers = snapshot.txns?.h1?.buyers;
  if (isNum(buyers) && buyers < s.minBuyersH1) return `too few different buyers in the last hour: ${buyers}, the bot needs at least ${s.minBuyersH1}`;
  return null;
}
