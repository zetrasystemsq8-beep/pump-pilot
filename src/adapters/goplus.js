// GoPlus Solana token security (no key):
// GET https://api.gopluslabs.io/api/v1/solana/token_security?contract_addresses={mint}
// Fields: https://docs.gopluslabs.io/reference/response-detail-1
// Checked against a real response: "percent" is a fraction (0.104 means 10.4%),
// while "balance" and "total_supply" are token amounts.
import { num, isAddress, sum, cleanText } from '../util.js';
import { similarCluster } from './rugcheck.js';
import { HttpError } from '../http.js';

const flag = (v) => (v === '1' || v === 1 ? true : v === '0' || v === 0 ? false : null);
const status = (field) => flag(field?.status);
const isSet = (v) => v === '1' || v === 1;

/** Share of supply in percent, or null if the two ways of reading it disagree. */
function holderShare(holder, supply) {
  const balance = num(holder?.balance);
  const fraction = num(holder?.percent);
  const fromBalance = supply > 0 && balance !== null && balance >= 0 ? (balance / supply) * 100 : null;
  const fromPercent = fraction !== null && fraction >= 0 && fraction <= 1 ? fraction * 100 : null;
  const share = fromBalance ?? fromPercent;
  if (share === null || share > 100.001) return null;
  if (fromBalance !== null && fraction !== null && (fromPercent === null || Math.abs(fromBalance - fromPercent) > 0.5)) return null;
  return share;
}

export function parseTokenSecurity(body, mint, { poolAddresses = [], now = Date.now() } = {}) {
  if (body?.code !== 1) {
    const limited = body?.code === 4029;
    throw new HttpError(`goplus: ${cleanText(String(body?.message ?? 'unexpected response'), 80)}`, {
      kind: limited ? 'rate-limit' : 'invalid',
    });
  }
  const r = body.result?.[mint];
  if (!r || typeof r !== 'object' || (!('mintable' in r) && !('holders' in r))) {
    throw new HttpError('goplus: no data for this token yet', { kind: 'no-data' });
  }

  const excluded = new Set(poolAddresses.filter(Boolean));
  for (const pool of Array.isArray(r.dex) ? r.dex : []) if (typeof pool?.id === 'string') excluded.add(pool.id);

  let top10Pct = null;
  let largestHolderPct = null;
  let cluster = null;
  let byOwner = null;
  let smallestListed = null;
  // Why the holder numbers are missing, so a report can say it instead of just "unknown".
  let holderGap = null;
  const listed = Array.isArray(r.holders) ? r.holders : [];
  if (!listed.length) holderGap = 'no-holder-list';
  else {
    const supply = num(r.total_supply);
    const all = listed.map((h) => ({ owner: h?.account || h?.token_account, tokenAccount: h?.token_account, share: holderShare(h, supply) }));
    if (all.every((h) => h.owner && h.share !== null)) {
      smallestListed = Math.min(...all.map((h) => h.share));
      byOwner = new Map();
      let removed = 0;
      for (const h of all) {
        if (excluded.has(h.owner) || excluded.has(h.tokenAccount)) removed += 1;
        else byOwner.set(h.owner, (byOwner.get(h.owner) ?? 0) + h.share);
      }
      const shares = [...byOwner.values()].sort((a, b) => b - a);
      // Only ten holders are listed. Each removed pool could be replaced by a wallet
      // no larger than the smallest listed one, so assume that worst case.
      const unseen = listed.length >= 10 ? removed * smallestListed : 0;
      top10Pct = Math.min(100, sum(shares.slice(0, 10)) + unseen);
      largestHolderPct = shares[0] ?? unseen;
      cluster = similarCluster(shares);
    } else {
      const unreadable = listed.some((h, i) => !all[i].owner || (all[i].share === null && (num(h?.balance) === null || num(h?.percent) === null)));
      holderGap = unreadable ? 'unreadable' : 'disagree';
    }
  }

  const creators = Array.isArray(r.creators) ? r.creators : Array.isArray(r.creator) ? r.creator : [];
  const creator = isAddress(creators[0]?.address) ? creators[0].address : null;
  // A creator outside the top ten holds at most as much as the tenth holder (an upper bound).
  let creatorPct = null;
  if (creator && byOwner) {
    creatorPct = byOwner.get(creator) ?? (listed.length >= 10 ? smallestListed : null);
  }

  const risks = [];
  const risk = (name) => risks.push({ name, level: 'danger' });
  if (status(r.balance_mutable_authority)) risk('Balance can be changed by authority');
  if (status(r.closable)) risk('Token can be closed by authority');
  if (Array.isArray(r.transfer_hook) && r.transfer_hook.length) risk('Transfer hook present');
  const fees = [r.transfer_fee?.current_fee_rate, r.transfer_fee?.scheduled_fee_rate].flat();
  if (fees.some((f) => num(f?.fee_rate) > 0)) risk('Transfer fee present');
  if (creators.some((c) => isSet(c?.malicious_address))) risk('Creator flagged as malicious');
  if ((r.mintable?.authority ?? []).some?.((a) => isSet(a?.malicious_address))) risk('Mint authority flagged as malicious');

  // New accounts that start frozen ("2") are as dangerous as a freeze authority.
  const frozenByDefault = r.default_account_state === '2' || r.default_account_state === 2;
  const holderCount = num(r.holder_count);

  return {
    source: 'goplus',
    fetchedAt: now,
    top10Pct,
    holderGap: top10Pct === null ? holderGap ?? 'unreadable' : null,
    largestHolderPct,
    creatorPct,
    creator,
    holderCount: holderCount > 0 ? holderCount : null,
    mintAuthority: status(r.mintable),
    freezeAuthority: frozenByDefault ? true : status(r.freezable),
    rugged: isSet(r.non_transferable) ? true : null,
    insidersDetected: null,
    risks,
    similarHolderCluster: cluster,
  };
}

export function createGoPlus(http, now) {
  return {
    async report(mint, poolAddresses) {
      if (!isAddress(mint)) throw new Error('invalid mint address');
      const body = await http.getJson('goplus', `/api/v1/solana/token_security?contract_addresses=${mint}`);
      return parseTokenSecurity(body, mint, { poolAddresses, now: now() });
    },
  };
}
