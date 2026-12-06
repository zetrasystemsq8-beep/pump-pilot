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
 * Order of sources: GoPlus, RugCheck (optional), then GeckoTerminal to fill gaps.
 */
export async function fetchEnrichment({ requests, sources, config, now, errors }) {
  const e = config.enrichment;
  const out = new Map();
  const make = (enabled, max, fetch) => ({ enabled, max, used: 0, down: false, fetch });
  const primary = [
    make(e.useGoPlus, e.maxGoPlusPerCycle, (r) => sources.goplus.report(r.mint, r.poolAddresses)),
    make(e.useRugCheck, e.maxRugCheckPerCycle, (r) => sources.rug.report(r.mint, r.poolAddresses)),
  ];
  const gecko = make(e.useGeckoTokenInfo, e.maxGeckoInfoPerCycle, (r) => sources.gecko.tokenInfo(r.mint));

  const ask = async (provider, request) => {
    if (!provider.enabled || provider.down || provider.used >= provider.max) return null;
    provider.used += 1;
    try {
      return await provider.fetch(request);
    } catch (error) {
      // "No data yet" is normal for a new token: it stays unknown, without a warning.
      if (error.kind !== 'no-data') errors.push(`enrichment: ${error.message}`);
      if (['rate-limit', 'budget', 'deadline'].includes(error.kind)) provider.down = true;
      return null;
    }
  };
  const incomplete = (d) => !d || d.top10Pct === null || d.creatorPct === null;
  // No point spending a request on a token that already fails a hard safety rule.
  const alreadyUnsafe = (d) => Boolean(d) && (d.mintAuthority === true || d.freezeAuthority === true
    || d.top10Pct > config.risk.maxTop10Pct || d.largestHolderPct > config.risk.maxSingleHolderPct);

  for (const request of requests) {
    const { current } = request;
    const young = current && now - current.fetchedAt < e.ttlMinutes * 60000;
    // Missing facts are asked for again after a few minutes: new coins often get listed later.
    const retryDue = young && incomplete(current) && !alreadyUnsafe(current)
      && now - current.fetchedAt >= e.retryIncompleteMinutes * 60000;
    const fresh = young && !retryDue;
    if (fresh && (!incomplete(current) || alreadyUnsafe(current))) continue;
    let data = retryDue ? current : null;
    if (!fresh) {
      for (const provider of primary) {
        if (!incomplete(data)) break;
        const found = await ask(provider, request);
        if (found) data = mergeSecurity(data, found);
      }
    }
    const base = data ?? (fresh ? current : null);
    if (incomplete(base) && !alreadyUnsafe(base)) {
      const info = await ask(gecko, request);
      // A weaker source alone must not replace a fuller earlier report, only add to it.
      if (info) data = mergeSecurity(base ?? current, info);
    }
    if (data) out.set(request.mint, data);
  }
  return out;
}

/** Fill gaps from a second source. When both disagree on a danger signal, keep the worse one. */
export function mergeSecurity(primary, secondary) {
  if (!primary) return secondary;
  const merged = { ...primary, source: `${primary.source}+${secondary.source}`, fetchedAt: Math.max(primary.fetchedAt ?? 0, secondary.fetchedAt ?? 0) };
  for (const key of ['top10Pct', 'largestHolderPct', 'creatorPct', 'creator', 'holderCount', 'insidersDetected']) {
    merged[key] ??= secondary[key];
  }
  merged.holderGap = merged.top10Pct === null ? primary.holderGap ?? secondary.holderGap ?? null : null;
  for (const key of ['mintAuthority', 'freezeAuthority', 'rugged']) {
    merged[key] = primary[key] === true || secondary[key] === true ? true : primary[key] ?? secondary[key];
  }
  return merged;
}
