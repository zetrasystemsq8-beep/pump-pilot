// End to end through the real HTTP client and adapters, using a fake network that
// answers in the documented response shapes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { runOnce, liveSources, doctor } from '../src/main.js';
import { loadState } from '../src/persistence.js';
import { address, START } from '../samples/scenario.js';
import { testConfig, tempDir } from './helpers.js';

const mint = address('A');
const poolAddress = address('A', 'Poo1');
const attributes = {
  address: poolAddress, name: 'LIVE / SOL', pool_created_at: new Date(START - 20 * 60000).toISOString(),
  base_token_price_usd: '0.0001', quote_token_price_usd: '80', reserve_in_usd: '45000',
  market_cap_usd: null, fdv_usd: '100000',
  volume_usd: { m5: '3500', h1: '36000' }, price_change_percentage: { m5: '3', h1: '18' },
  transactions: { m5: { buys: 30, sells: 20, buyers: 18, sellers: 12 }, h1: { buys: 240, sells: 160, buyers: 140, sellers: 90 } },
};
const poolBody = {
  data: [{ id: `solana_${poolAddress}`, type: 'pool', attributes, relationships: {
    base_token: { data: { id: `solana_${mint}` } },
    quote_token: { data: { id: 'solana_So11111111111111111111111111111111111111112' } },
    dex: { data: { id: 'pumpswap' } },
  } }],
  included: [{ id: `solana_${mint}`, attributes: { name: 'Live', symbol: 'LIVE' } }],
};
const report = {
  token: { supply: 1e15, mintAuthority: null, freezeAuthority: null }, creatorBalance: 0, totalHolders: 700, rugged: false,
  topHolders: [{ owner: poolAddress, address: 'v', pct: 60 }, { owner: 'a', address: 'a', pct: 4 }, { owner: 'b', address: 'b', pct: 3 }],
  markets: [{ pubkey: poolAddress }], risks: [],
};

const fakeFetch = async (url) => {
  let body;
  if (url.includes('/new_pools')) body = url.endsWith('page=1') ? poolBody : { data: [] };
  else if (url.includes('/pools/multi/')) body = poolBody;
  else if (url.includes('rugcheck')) body = report;
  else return { ok: false, status: 404, headers: { get: () => null }, text: async () => '' };
  return { ok: true, status: 200, headers: { get: () => null }, text: async () => JSON.stringify(body) };
};

test('discover, watch, then buy through the real adapters', async () => {
  const config = testConfig();
  const dir = await tempDir();
  const messages = [];
  for (let i = 0; i < 3; i += 1) {
    const now = START + i * 5 * 60000;
    await runOnce({
      config, dir, now, log: () => {}, telegram: { send: async (m) => messages.push(...m) },
      sources: liveSources(config, { fetch: fakeFetch, clock: () => now }),
    });
  }
  const { state } = await loadState(dir, config, START);
  assert.equal(state.positions.open.length, 1);
  assert.equal(state.positions.open[0].symbol, 'LIVE');
  assert.equal(state.history.trades.length, 1);
  assert.equal(state.positions.open[0].security.top10Pct, 7);
  assert.ok(messages.some((m) => m.includes('BUY (paper) LIVE')));
});

test('doctor passes when sources answer correctly', async () => {
  const config = testConfig();
  const lines = [];
  assert.equal(await doctor(config, (l) => lines.push(l), liveSources(config, { fetch: fakeFetch })), true);
  assert.ok(lines.filter((l) => l.startsWith('PASS')).length >= 3);
});
