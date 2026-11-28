import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePoolList, parseTokenInfo } from '../src/adapters/geckoterminal.js';
import { parsePair } from '../src/adapters/dexscreener.js';
import { parseReport, similarCluster } from '../src/adapters/rugcheck.js';
import { discoverTokens } from '../src/scanner.js';
import { fetchMarketData, mergeSecurity } from '../src/market-data.js';
import { num, cleanText } from '../src/util.js';
import { address } from '../samples/scenario.js';
import { testConfig, pool, START } from './helpers.js';

// Shape copied from the published GeckoTerminal "new pools" example.
const geckoBody = {
  data: [{
    id: 'solana_6EiJDBoHqRA3m6FqYBphpGomspmFxtj4mawUKYMZtcVG',
    type: 'pool',
    attributes: {
      base_token_price_usd: '0.00000148440590295321912651916468',
      quote_token_price_usd: '83.768359508641337467',
      address: '6EiJDBoHqRA3m6FqYBphpGomspmFxtj4mawUKYMZtcVG',
      name: 'MadDonkey / SOL',
      pool_created_at: '2026-05-27T14:58:17Z',
      fdv_usd: '3847.309588',
      market_cap_usd: null,
      price_change_percentage: { m5: '-18.046', h1: '-18.046' },
      transactions: { h1: { buys: 1, sells: 1, buyers: 1, sellers: 1 } },
      volume_usd: { h1: '6.7101798706' },
      reserve_in_usd: null,
    },
    relationships: {
      base_token: { data: { id: 'solana_2R33cGC6WaP1j2wcvmkAvGjTeEy1N1hvwZtBykmypump' } },
      quote_token: { data: { id: 'solana_So11111111111111111111111111111111111111112' } },
      dex: { data: { id: 'pump-fun' } },
    },
  }],
  included: [{ id: 'solana_2R33cGC6WaP1j2wcvmkAvGjTeEy1N1hvwZtBykmypump', attributes: { name: 'Donkey', symbol: 'MadDonkey' } }],
};

test('GeckoTerminal pools are parsed and missing values stay null', () => {
  const [p] = parsePoolList(geckoBody, START);
  assert.equal(p.mint, '2R33cGC6WaP1j2wcvmkAvGjTeEy1N1hvwZtBykmypump');
  assert.equal(p.dex, 'pump-fun');
  assert.equal(p.symbol, 'MadDonkey');
  assert.equal(p.solPriceUsd, 83.76835950864134);
  assert.equal(p.liquidityUsd, null);
  assert.equal(p.marketCapUsd, null);
  assert.equal(p.volume.m5, null);
  assert.equal(p.txns.m5.buys, null);
});

test('unexpected API shapes raise instead of producing data', () => {
  assert.throws(() => parsePoolList({ error: 'nope' }, START));
  assert.throws(() => parseTokenInfo({}));
  assert.throws(() => parseReport({ message: 'not found' }));
});

test('num never turns missing data into zero', () => {
  for (const value of [null, undefined, '', '  ', 'abc', NaN, Infinity, true, {}]) assert.equal(num(value), null);
  assert.equal(num('0'), 0);
});

test('token names are sanitised', () => {
  assert.equal(cleanText('[Win](https://x.io)‮<b>\n`'), 'Winhttps x.iob');
});

test('GeckoTerminal token info maps authorities and holders', () => {
  const s = parseTokenInfo({ data: { attributes: {
    holders: { count: 19901, distribution_percentage: { top_10: '32.9547' } },
    mint_authority: 'no', freeze_authority: 'yes', developer_holding_percentage: '10.72', is_honeypot: 'unknown',
  } } });
  assert.equal(s.top10Pct, 32.9547);
  assert.equal(s.mintAuthority, false);
  assert.equal(s.freezeAuthority, true);
  assert.equal(s.creatorPct, 10.72);
  assert.equal(s.rugged, null);
});

test('RugCheck report excludes pool accounts and computes creator share', () => {
  const s = parseReport({
    token: { supply: 1000, mintAuthority: null, freezeAuthority: null },
    creatorBalance: 50,
    totalHolders: 300,
    rugged: false,
    markets: [{ pubkey: 'POOL', liquidityAAccount: 'VAULT' }],
    knownAccounts: { LOCK: { type: 'LOCKER' } },
    topHolders: [
      { owner: 'POOL', address: 'x', pct: 70 }, { owner: 'y', address: 'VAULT', pct: 10 },
      { owner: 'LOCK', address: 'z', pct: 5 }, { owner: 'alice', address: 'a1', pct: 3 },
      { owner: 'alice', address: 'a2', pct: 2 }, { owner: 'bob', address: 'b', pct: 4 },
    ],
    risks: [{ name: 'Mutable metadata', level: 'warn' }],
  });
  assert.equal(s.top10Pct, 9);
  assert.equal(s.largestHolderPct, 5);
  assert.equal(s.creatorPct, 5);
  assert.equal(s.mintAuthority, false);
});

test('RugCheck absent fields are unknown, not safe', () => {
  const s = parseReport({ risks: [] });
  for (const key of ['top10Pct', 'creatorPct', 'mintAuthority', 'freezeAuthority', 'rugged', 'holderCount']) assert.equal(s[key], null, key);
});

test('near-identical holdings are detected', () => {
  assert.equal(similarCluster([2.01, 2.02, 2.0, 2.03, 2.04, 7]), 5);
  assert.equal(similarCluster([1, 3, 5, 7]), 1);
});

test('conflicting security sources keep the dangerous answer', () => {
  const merged = mergeSecurity(
    { source: 'a', mintAuthority: false, freezeAuthority: null, rugged: false, top10Pct: null },
    { source: 'b', mintAuthority: true, freezeAuthority: false, rugged: null, top10Pct: 20 },
  );
  assert.equal(merged.mintAuthority, true);
  assert.equal(merged.freezeAuthority, false);
  assert.equal(merged.top10Pct, 20);
});

test('DexScreener pairs are parsed without inventing unique buyers', () => {
  const p = parsePair({
    chainId: 'solana', dexId: 'pumpfun', pairAddress: address('B', 'Poo1'), priceUsd: '0.5',
    baseToken: { address: address('B'), name: 'B', symbol: 'B' }, txns: { h1: { buys: 3, sells: 1 } },
  });
  assert.equal(p.dex, 'pump-fun');
  assert.equal(p.txns.h1.buyers, null);
  assert.equal(p.liquidityUsd, null);
});

const gecko = (pools) => ({ gecko: { newPools: async (page) => (page === 1 ? pools : []) } });

test('discovery finds new pump tokens once and ignores everything else', async () => {
  const config = testConfig();
  const seen = { tokens: {} };
  const pools = [
    pool('A', 'NEW'), pool('B', 'OTHERDEX', { dex: 'raydium' }),
    pool('C', 'OLD', { createdAt: START - 48 * 3600000 }), pool('D', 'NOAGE', { createdAt: null }),
    pool('A', 'NEW-DUPLICATE'),
  ];
  const first = await discoverTokens({ sources: gecko(pools), seen, config, now: START, errors: [] });
  assert.deepEqual(first.discovered.map((p) => p.symbol), ['NEW']);
  const second = await discoverTokens({ sources: gecko(pools), seen, config, now: START, errors: [] });
  assert.equal(second.discovered.length, 0);
  assert.equal(second.updates.length, 1);
});

test('discovery falls back to DexScreener and survives total failure', async () => {
  const config = testConfig();
  const down = async () => { throw new Error('HTTP 500'); };
  const errors = [];
  const sources = { gecko: { newPools: down }, dex: { latestPumpMints: async () => [address('A')], pairsForMints: async () => [pool('A', 'ALT')] } };
  const found = await discoverTokens({ sources, seen: { tokens: {} }, config, now: START, errors });
  assert.equal(found.discovered[0].symbol, 'ALT');
  sources.dex.latestPumpMints = down;
  const none = await discoverTokens({ sources, seen: { tokens: {} }, config, now: START, errors });
  assert.equal(none.discovered.length, 0);
  assert.ok(errors.length >= 3);
});

test('market data follows a graduated token to its new pool only', async () => {
  const config = testConfig();
  const target = { mint: address('A'), poolAddress: address('A', 'Poo1') };
  const oldPool = pool('A', 'G', { dex: 'pump-fun', graduation: { completed: true, destinationPool: address('A', 'Poo2') } });
  const newPool = pool('A', 'G', { poolAddress: address('A', 'Poo2'), priceUsd: 0.0002 });
  const stray = pool('A', 'G', { poolAddress: address('A', 'Poo3'), dex: 'raydium', liquidityUsd: 9e9 });
  const sources = { gecko: { pools: async () => [oldPool] }, dex: { pairsForMints: async () => [stray, newPool] } };
  const data = await fetchMarketData({ targets: [target], sources, config, errors: [] });
  assert.equal(data.get(target.mint).poolAddress, newPool.poolAddress);
});

test('market data is absent, not stale, when every source fails', async () => {
  const down = async () => { throw new Error('down'); };
  const errors = [];
  const data = await fetchMarketData({
    targets: [{ mint: address('A'), poolAddress: address('A', 'Poo1') }],
    sources: { gecko: { pools: down }, dex: { pairsForMints: down } }, config: testConfig(), errors,
  });
  assert.equal(data.size, 0);
  assert.equal(errors.length, 2);
});
