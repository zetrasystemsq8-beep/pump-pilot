// DexScreener public API (no key). https://docs.dexscreener.com/api/reference
// Used as a fallback. It has no unique buyer/seller counts, so those stay null.
import { num, isAddress, cleanText } from '../util.js';

const DEX_IDS = { pumpfun: 'pump-fun', pumpswap: 'pumpswap' };
const FRAMES = ['m5', 'h1', 'h6', 'h24'];
const frames = (obj, fn = num) => Object.fromEntries(FRAMES.map((f) => [f, fn(obj?.[f])]));
const txnFrame = (t) => ({ buys: num(t?.buys), sells: num(t?.sells), buyers: null, sellers: null });

export function parsePair(p, observedAt = Date.now()) {
  if (p?.chainId !== 'solana' || !isAddress(p?.baseToken?.address) || !isAddress(p?.pairAddress)) return null;
  const price = num(p.priceUsd);
  return {
    mint: p.baseToken.address,
    poolAddress: p.pairAddress,
    dex: DEX_IDS[p.dexId] ?? p.dexId ?? null,
    name: cleanText(p.baseToken.name),
    symbol: cleanText(p.baseToken.symbol, 16),
    createdAt: num(p.pairCreatedAt),
    observedAt,
    priceUsd: price !== null && price > 0 ? price : null,
    marketCapUsd: num(p.marketCap),
    fdvUsd: num(p.fdv),
    liquidityUsd: num(p.liquidity?.usd),
    volume: frames(p.volume),
    priceChange: frames(p.priceChange),
    txns: frames(p.txns, txnFrame),
    solPriceUsd: null,
    graduation: null,
    source: 'dexscreener',
  };
}

export function createDexScreener(http, now) {
  return {
    /** All pairs for up to 30 mints. */
    async pairsForMints(mints) {
      const list = mints.filter(isAddress).slice(0, 30);
      if (!list.length) return [];
      const body = await http.getJson('dexscreener', `/tokens/v1/solana/${list.join(',')}`);
      if (!Array.isArray(body)) throw new Error('dexscreener: unexpected response shape');
      return body.map((p) => parsePair(p, now())).filter(Boolean);
    },
    /** Fallback discovery: recently updated token profiles whose mint ends in "pump". */
    async latestPumpMints() {
      const body = await http.getJson('dexscreener', '/token-profiles/latest/v1');
      const list = Array.isArray(body) ? body : [body];
      return list
        .filter((t) => t?.chainId === 'solana' && isAddress(t.tokenAddress) && t.tokenAddress.endsWith('pump'))
        .map((t) => t.tokenAddress);
    },
  };
}
