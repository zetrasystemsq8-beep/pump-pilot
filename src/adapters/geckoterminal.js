// GeckoTerminal public API (no key). Response format documented at
// https://docs.coingecko.com/demo/reference/latest-pools-list
// Data provided by GeckoTerminal (attribution is required when displaying it).
import { num, isAddress, cleanText } from '../util.js';

const WSOL = 'solana_So11111111111111111111111111111111111111112';
const FRAMES = ['m5', 'h1', 'h6', 'h24'];

const stripNetwork = (id) => (typeof id === 'string' ? id.replace(/^solana_/, '') : null);
const frames = (obj, fn = num) => Object.fromEntries(FRAMES.map((f) => [f, fn(obj?.[f])]));
const txnFrame = (t) => ({
  buys: num(t?.buys), sells: num(t?.sells), buyers: num(t?.buyers), sellers: num(t?.sellers),
});

export function parsePool(item, included = new Map(), observedAt = Date.now()) {
  const a = item?.attributes;
  if (!a) return null;
  const baseId = item.relationships?.base_token?.data?.id;
  const mint = stripNetwork(baseId);
  if (!isAddress(mint) || !isAddress(a.address)) return null;
  const token = included.get(baseId)?.attributes;
  const quoteId = item.relationships?.quote_token?.data?.id;
  const created = Date.parse(a.pool_created_at);
  const launch = a.launchpad_details;
  const price = num(a.base_token_price_usd);
  const liquidity = num(a.reserve_in_usd);
  return {
    mint,
    poolAddress: a.address,
    dex: item.relationships?.dex?.data?.id ?? null,
    name: cleanText(token?.name ?? String(a.name ?? '').split(' / ')[0]),
    symbol: cleanText(token?.symbol ?? String(a.name ?? '').split(' / ')[0], 16),
    createdAt: Number.isFinite(created) ? created : null,
    observedAt,
    priceUsd: price !== null && price > 0 ? price : null,
    marketCapUsd: num(a.market_cap_usd),
    fdvUsd: num(a.fdv_usd),
    liquidityUsd: liquidity !== null && liquidity >= 0 ? liquidity : null,
    volume: frames(a.volume_usd),
    priceChange: frames(a.price_change_percentage),
    txns: frames(a.transactions, txnFrame),
    solPriceUsd: quoteId === WSOL ? num(a.quote_token_price_usd) : null,
    graduation: launch
      ? {
          completed: typeof launch.completed === 'boolean' ? launch.completed : null,
          pct: num(launch.graduation_percentage),
          destinationPool: isAddress(launch.migrated_destination_pool_address) ? launch.migrated_destination_pool_address : null,
        }
      : null,
    source: 'geckoterminal',
  };
}

export function parsePoolList(body, observedAt) {
  if (!Array.isArray(body?.data)) throw new Error('geckoterminal: unexpected response shape (no data list)');
  const included = new Map((body.included ?? []).map((x) => [x.id, x]));
  return body.data.map((item) => parsePool(item, included, observedAt)).filter(Boolean);
}

const authority = (v) => (v === 'yes' ? true : v === 'no' ? false : null);

export function parseTokenInfo(body, observedAt = Date.now()) {
  const a = body?.data?.attributes;
  if (!a) throw new Error('geckoterminal: unexpected token info shape');
  return {
    source: 'geckoterminal-info',
    fetchedAt: observedAt,
    top10Pct: num(a.holders?.distribution_percentage?.top_10),
    largestHolderPct: null,
    creatorPct: num(a.developer_holding_percentage),
    creator: isAddress(a.developer_address) ? a.developer_address : null,
    holderCount: num(a.holders?.count),
    mintAuthority: authority(a.mint_authority),
    freezeAuthority: authority(a.freeze_authority),
    rugged: a.is_honeypot === true || a.is_honeypot === 'yes' ? true : null,
    insidersDetected: null,
    risks: [],
    similarHolderCluster: null,
  };
}

export function createGeckoTerminal(http, now) {
  return {
    async newPools(page = 1) {
      const body = await http.getJson('geckoterminal', `/networks/solana/new_pools?include=base_token,dex&page=${page}`);
      return parsePoolList(body, now());
    },
    /** Up to 30 pools per request. */
    async pools(addresses) {
      const list = addresses.filter(isAddress).slice(0, 30);
      if (!list.length) return [];
      const body = await http.getJson('geckoterminal', `/networks/solana/pools/multi/${list.join(',')}?include=base_token,dex`);
      return parsePoolList(body, now());
    },
    async tokenInfo(mint) {
      if (!isAddress(mint)) throw new Error('invalid mint address');
      return parseTokenInfo(await http.getJson('geckoterminal', `/networks/solana/tokens/${mint}/info`), now());
    },
  };
}
