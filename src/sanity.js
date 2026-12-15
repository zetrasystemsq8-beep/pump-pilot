// Impossible-price guard. A price feed can be wrong (wrong units, a different pool, a manipulated thin pool).
// A practice profit made from such a price is not real, so for a coin being held the bot never believes an
// upward price that looks impossible: it keeps using the last believable price instead.
import { isNum } from './util.js';

const compact = (v) => (v >= 1e9 ? `$${(v / 1e9).toFixed(0)} billion` : v >= 1e6 ? `$${(v / 1e6).toFixed(0)} million` : `$${Math.round(v).toLocaleString('en-US')}`);

/** Returns the snapshot to use and, when the price was not believed, a plain-English reason. */
export function checkPrice({ position, snapshot, config }) {
  const s = config.sanity;
  const price = snapshot.priceUsd;
  const last = isNum(position.lastPriceUsd) && position.lastPriceUsd > 0 ? position.lastPriceUsd : position.entryPriceUsd;
  if (!isNum(price) || price <= 0 || !isNum(last) || last <= 0 || price <= last) return { snapshot, reason: null };
  const reasons = [];
  if (price > last * s.maxJumpFactor) reasons.push(`${Math.round(price / last).toLocaleString('en-US')} times the price one check earlier`);
  if (isNum(position.entryPriceUsd) && price > position.entryPriceUsd * s.maxGainFactor) reasons.push(`more than ${s.maxGainFactor.toLocaleString('en-US')} times the buy price`);
  const cap = isNum(snapshot.marketCapUsd) ? snapshot.marketCapUsd : snapshot.fdvUsd;
  if (isNum(cap) && cap > s.maxMarketCapUsd) reasons.push(`a total coin value of ${compact(cap)}`);
  if (isNum(cap) && isNum(snapshot.liquidityUsd) && snapshot.liquidityUsd > 0 && cap / snapshot.liquidityUsd > s.maxMarketCapToLiquidity) {
    reasons.push('a price far bigger than the money in the pool could support');
  }
  if (!reasons.length) return { snapshot, reason: null };
  return { snapshot: { ...snapshot, priceUsd: last }, reason: reasons.join('; ') };
}

/** A finished trade whose profit came from a price that looks impossible. Its history is kept, but it is not counted. */
export const isSuspectTrade = (closed, config) => isNum(closed.returnPct) && closed.returnPct >= config.sanity.suspectReturnPct;
