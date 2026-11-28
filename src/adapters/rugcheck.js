// RugCheck report: GET https://api.rugcheck.xyz/v1/tokens/{mint}/report (no key).
// RugCheck publishes little formal field documentation, so every field is treated
// as optional: anything absent or unexpected becomes null ("unknown"), never "safe".
import { num, isNum, isAddress, sum, cleanText } from '../util.js';

const authority = (report, key) => {
  for (const holder of [report.token, report]) {
    if (holder && typeof holder === 'object' && key in holder) {
      return holder[key] !== null && holder[key] !== '';
    }
  }
  return null;
};

/** Count the largest group of holders with near-identical balances (possible coordinated wallets). */
export function similarCluster(percentages) {
  const list = percentages.filter((p) => p >= 0.5).sort((a, b) => a - b);
  let best = 0;
  for (let i = 0, j = 0; i < list.length; i += 1) {
    while (list[i] - list[j] > 0.05) j += 1;
    best = Math.max(best, i - j + 1);
  }
  return best;
}

export function parseReport(report, { poolAddresses = [], now = Date.now() } = {}) {
  if (!report || typeof report !== 'object' || (!('topHolders' in report) && !('token' in report) && !('risks' in report))) {
    throw new Error('rugcheck: unexpected report shape');
  }
  // Pool, bonding-curve and locker accounts are not investors.
  const excluded = new Set(poolAddresses.filter(Boolean));
  for (const market of Array.isArray(report.markets) ? report.markets : []) {
    for (const key of ['pubkey', 'liquidityAAccount', 'liquidityBAccount']) {
      if (typeof market?.[key] === 'string') excluded.add(market[key]);
    }
  }
  for (const [address, info] of Object.entries(report.knownAccounts ?? {})) {
    if (info?.type === 'AMM' || info?.type === 'LOCKER') excluded.add(address);
  }

  let top10Pct = null;
  let largestHolderPct = null;
  let cluster = null;
  if (Array.isArray(report.topHolders) && report.topHolders.length) {
    const byOwner = new Map();
    let usable = true;
    for (const h of report.topHolders) {
      if (excluded.has(h?.owner) || excluded.has(h?.address)) continue;
      const share = num(h?.pct);
      const key = h?.owner ?? h?.address;
      if (share === null || share < 0 || share > 100 || !key) {
        usable = false;
        break;
      }
      byOwner.set(key, (byOwner.get(key) ?? 0) + share);
    }
    if (usable) {
      const shares = [...byOwner.values()].sort((a, b) => b - a);
      top10Pct = sum(shares.slice(0, 10));
      largestHolderPct = shares[0] ?? 0;
      cluster = similarCluster(shares);
    }
  }

  const supply = num(report.token?.supply);
  const creatorBalance = num(report.creatorBalance);
  const creatorPct = supply > 0 && isNum(creatorBalance) && creatorBalance >= 0 && creatorBalance <= supply
    ? (creatorBalance / supply) * 100
    : null;

  return {
    source: 'rugcheck',
    fetchedAt: now,
    top10Pct,
    largestHolderPct,
    creatorPct,
    creator: isAddress(report.creator) ? report.creator : null,
    holderCount: num(report.totalHolders) || null,
    mintAuthority: authority(report, 'mintAuthority'),
    freezeAuthority: authority(report, 'freezeAuthority'),
    rugged: typeof report.rugged === 'boolean' ? report.rugged : null,
    insidersDetected: num(report.graphInsidersDetected),
    risks: Array.isArray(report.risks)
      ? report.risks.slice(0, 20).map((r) => ({ name: cleanText(r?.name, 80), level: cleanText(r?.level, 12) }))
      : null,
    similarHolderCluster: cluster,
  };
}

export function createRugCheck(http, now) {
  return {
    async report(mint, poolAddresses) {
      if (!isAddress(mint)) throw new Error('invalid mint address');
      const body = await http.getJson('rugcheck', `/v1/tokens/${mint}/report`);
      return parseReport(body, { poolAddresses, now: now() });
    },
  };
}
