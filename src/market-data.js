import { chunk, isNum } from './util.js';
import { bestPairs } from './scanner.js';

/** True when a bonding curve has graduated and trading moved to a different pool. */
export const hasMoved = (pool) => Boolean(pool.graduation?.completed && pool.graduation.destinationPool
  && pool.graduation.destinationPool !== pool.poolAddress);

/**
 * Refresh market data for tracked tokens. `targets` is in priority order
 * (open positions first). Returns Map<mint, snapshot>. A token that cannot be
 * refreshed is simply absent: stale data is never reused as current.
 */
export async function fetchMarketData({ targets, known = new Map(), sources, config, errors }) {
  const result = new Map(known);
  const wanted = targets.filter((t) => !result.has(t.mint));

  for (const batch of chunk(wanted, 30)) {
    try {
      const pools = await sources.gecko.pools(batch.map((t) => t.poolAddress));
      const byAddress = new Map(pools.map((p) => [p.poolAddress, p]));
      for (const target of batch) {
        const pool = byAddress.get(target.poolAddress);
        if (!pool || pool.mint !== target.mint) continue;
        // A graduated bonding curve is no longer the live market.
        if (hasMoved(pool)) {
          target.migrateTo = pool.graduation.destinationPool;
          continue;
        }
        if (isNum(pool.priceUsd)) result.set(target.mint, pool);
      }
    } catch (error) {
      errors.push(`market data: ${error.message}`);
      break;
    }
  }

  const missing = targets.filter((t) => !result.has(t.mint));
  if (missing.length && config.discovery.useDexScreenerFallback) {
    for (const batch of chunk(missing, 30)) {
      try {
        const pairs = await sources.dex.pairsForMints(batch.map((t) => t.mint));
        for (const target of batch) {
          const own = pairs.filter((p) => p.mint === target.mint);
          const preferred = target.migrateTo ?? target.poolAddress;
          // Same pool, or after graduation the most liquid pump pool. Never an unrelated market.
          const pick = own.find((p) => p.poolAddress === preferred)
            ?? (target.migrateTo || (target.dex === 'pump-fun' && !own.some((p) => p.poolAddress === target.poolAddress))
              ? bestPairs(own.filter((p) => p.dex === 'pumpswap'), ['pumpswap'])[0]
              : null);
          if (pick && isNum(pick.priceUsd)) result.set(target.mint, pick);
        }
      } catch (error) {
        errors.push(`market data fallback: ${error.message}`);
        break;
      }
    }
  }
  return result;
}

/**
 * Fetch holder/creator data for tokens that need it, within the per-run budget.
 * `requests` is in priority order: { mint, poolAddresses, current }.
 */
export async function fetchEnrichment({ requests, sources, config, now, errors }) {
  const e = config.enrichment;
  const out = new Map();
  let rug = 0;
  let gecko = 0;
  let rugDown = false;
  let geckoDown = false;
  for (const request of requests) {
    if (request.current && now - request.current.fetchedAt < e.ttlMinutes * 60000) continue;
    let data = null;
    if (e.useRugCheck && !rugDown && rug < e.maxRugCheckPerCycle) {
      rug += 1;
      try {
        data = await sources.rug.report(request.mint, request.poolAddresses);
      } catch (error) {
        errors.push(`enrichment: ${error.message}`);
        if (['rate-limit', 'budget', 'deadline'].includes(error.kind)) rugDown = true;
      }
    }
    const incomplete = !data || data.top10Pct === null || data.creatorPct === null;
    if (incomplete && e.useGeckoTokenInfo && !geckoDown && gecko < e.maxGeckoInfoPerCycle) {
      gecko += 1;
      try {
        data = mergeSecurity(data, await sources.gecko.tokenInfo(request.mint));
      } catch (error) {
        errors.push(`enrichment: ${error.message}`);
        if (['rate-limit', 'budget', 'deadline'].includes(error.kind)) geckoDown = true;
      }
    }
    // A weaker second source must not replace a fuller earlier report, only add warnings to it.
    if (data?.source === 'geckoterminal-info' && request.current?.source?.startsWith('rugcheck')) {
      data = mergeSecurity(request.current, data);
    }
    if (data) out.set(request.mint, data);
  }
  return out;
}

/** Fill gaps from a second source. When both disagree on a danger signal, keep the worse one. */
export function mergeSecurity(primary, secondary) {
  if (!primary) return secondary;
  const merged = { ...primary, source: `${primary.source}+${secondary.source}` };
  for (const key of ['top10Pct', 'largestHolderPct', 'creatorPct', 'creator', 'holderCount', 'insidersDetected']) {
    merged[key] ??= secondary[key];
  }
  for (const key of ['mintAuthority', 'freezeAuthority', 'rugged']) {
    merged[key] = primary[key] === true || secondary[key] === true ? true : primary[key] ?? secondary[key];
  }
  return merged;
}
