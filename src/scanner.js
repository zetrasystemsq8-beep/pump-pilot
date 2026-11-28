import { isNum } from './util.js';

/**
 * Discover new Pump.fun tokens. Returns only mints never seen before and records
 * them, so a token is not treated as "new" twice. Also reports newer pool
 * addresses for tokens already tracked (for example after graduation).
 */
export async function discoverTokens({ sources, seen, config, now, errors }) {
  const { dexIds, newPoolPages, maxTokenAgeHours, useDexScreenerFallback } = config.discovery;
  const pools = [];
  let pagesOk = 0;
  for (let page = 1; page <= newPoolPages; page += 1) {
    try {
      pools.push(...(await sources.gecko.newPools(page)));
      pagesOk += 1;
    } catch (error) {
      errors.push(`discovery: ${error.message}`);
      break;
    }
  }

  if (pagesOk === 0 && useDexScreenerFallback) {
    try {
      const mints = (await sources.dex.latestPumpMints()).filter((m) => !seen.tokens[m]);
      pools.push(...bestPairs(await sources.dex.pairsForMints(mints)));
    } catch (error) {
      errors.push(`discovery fallback: ${error.message}`);
    }
  }

  const discovered = [];
  const updates = [];
  const handled = new Set();
  for (const pool of pools) {
    if (!dexIds.includes(pool.dex) || handled.has(pool.mint)) continue;
    handled.add(pool.mint);
    if (seen.tokens[pool.mint]) {
      updates.push(pool);
      continue;
    }
    // Unknown creation time is not accepted as "new".
    if (!isNum(pool.createdAt) || now - pool.createdAt > maxTokenAgeHours * 3600000) continue;
    seen.tokens[pool.mint] = { symbol: pool.symbol, firstSeen: now, status: 'tracked', reason: null };
    discovered.push(pool);
  }
  pruneSeen(seen, config.discovery.maxSeenTokens);
  return { discovered, updates };
}

/** Pick the most liquid pump pair for every mint. */
export function bestPairs(pairs, dexIds = ['pump-fun', 'pumpswap']) {
  const best = new Map();
  for (const pair of pairs) {
    if (!dexIds.includes(pair.dex)) continue;
    const current = best.get(pair.mint);
    if (!current || (pair.liquidityUsd ?? -1) > (current.liquidityUsd ?? -1)) best.set(pair.mint, pair);
  }
  return [...best.values()];
}

export function pruneSeen(seen, max) {
  const keys = Object.keys(seen.tokens);
  if (keys.length <= max) return;
  keys
    .filter((k) => seen.tokens[k].status !== 'traded' && seen.tokens[k].status !== 'tracked')
    .sort((a, b) => seen.tokens[a].firstSeen - seen.tokens[b].firstSeen)
    .slice(0, keys.length - max)
    .forEach((k) => delete seen.tokens[k]);
}
