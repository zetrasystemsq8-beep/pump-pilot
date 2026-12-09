import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseTokenSecurity } from '../src/adapters/goplus.js';
import { fetchEnrichment } from '../src/market-data.js';
import { createHttpClient } from '../src/http.js';
import { analyzeToken } from '../src/analyzer.js';
import { address } from '../samples/scenario.js';
import { testConfig, pool, safeSecurity, START } from './helpers.js';

// A real response for BONK, with the long "dex" list trimmed.
const bonk = JSON.parse(readFileSync(new URL('./fixtures/goplus-bonk.json', import.meta.url), 'utf8'));
const mint = 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263';
const edit = (change) => {
  const body = structuredClone(bonk);
  change(body.result[mint]);
  return parseTokenSecurity(body, mint);
};

test('a real GoPlus response is read in the right units', () => {
  const s = parseTokenSecurity(bonk, mint, { now: START });
  assert.ok(Math.abs(s.largestHolderPct - 10.395) < 0.01);
  assert.ok(s.top10Pct > 39 && s.top10Pct < 41, String(s.top10Pct));
  assert.equal(s.holderCount, 1020703);
  assert.deepEqual([s.mintAuthority, s.freezeAuthority, s.rugged, s.creatorPct], [false, false, null, null]);
  assert.deepEqual(s.risks, []);
});

test('pool wallets are excluded, assuming the worst about the unseen holder', () => {
  const owner = bonk.result[mint].holders[0].account;
  const all = parseTokenSecurity(bonk, mint);
  const without = parseTokenSecurity(bonk, mint, { poolAddresses: [owner] });
  assert.ok(without.largestHolderPct < all.largestHolderPct);
  assert.ok(Math.abs(all.top10Pct - without.top10Pct - (10.395 - 1.2753)) < 0.01);
});

test('contradictory or missing holder numbers are unknown, not safe', () => {
  assert.equal(edit((r) => { r.holders[0].percent = '10.4'; }).top10Pct, null);
  assert.equal(edit((r) => { r.holders[0].percent = '0.001'; }).top10Pct, null);
  assert.equal(edit((r) => { delete r.holders[0].balance; delete r.holders[0].percent; }).top10Pct, null);
  const blank = edit((r) => { r.holders = []; delete r.mintable; r.holder_count = ''; r.mintable = {}; delete r.freezable; });
  for (const key of ['top10Pct', 'largestHolderPct', 'holderCount', 'mintAuthority', 'freezeAuthority']) assert.equal(blank[key], null, key);
});

test('creator share is exact when listed and an upper bound otherwise', () => {
  const listed = bonk.result[mint].holders[1].account;
  assert.ok(Math.abs(edit((r) => { r.creators = [{ address: listed }]; }).creatorPct - 9.486) < 0.01);
  assert.ok(Math.abs(edit((r) => { r.creators = [{ address: address('C', 'Crea') }]; }).creatorPct - 1.2753) < 0.01);
});

test('dangerous token powers are rejected', () => {
  const s = edit((r) => {
    r.mintable.status = '1';
    r.default_account_state = '2';
    r.balance_mutable_authority.status = '1';
    r.transfer_hook = [{ address: 'x' }];
    r.non_transferable = '1';
    r.creators = [{ address: address('C', 'Crea'), malicious_address: 1 }];
  });
  const codes = analyzeToken({ snapshot: pool('A', 'T'), security: s, config: testConfig() }).flags.hard.map((f) => f.code);
  for (const code of ['mint-authority', 'freeze-authority', 'rugged', 'provider-risk']) assert.ok(codes.includes(code), code);
});

test('empty results and error codes raise', () => {
  assert.throws(() => parseTokenSecurity({ code: 1, result: {} }, mint), { kind: 'no-data' });
  assert.throws(() => parseTokenSecurity({ code: 4029, message: 'too many requests' }, mint), { kind: 'rate-limit' });
  assert.throws(() => parseTokenSecurity({}, mint));
});

const request = (current = null) => ({ mint: address('A'), poolAddresses: [], current });

test('GeckoTerminal fills a missing creator share', async () => {
  const sources = {
    goplus: { report: async () => safeSecurity({ source: 'goplus', creatorPct: null }) },
    gecko: { tokenInfo: async () => safeSecurity({ source: 'geckoterminal-info', creatorPct: 3, top10Pct: 60 }) },
  };
  const out = await fetchEnrichment({ requests: [request()], sources, config: testConfig(), now: START, errors: [] });
  const s = out.get(address('A'));
  assert.deepEqual([s.creatorPct, s.top10Pct], [3, 18]);
});

test('a still-missing creator share is retried without asking GoPlus again', async () => {
  const sources = {
    goplus: { report: async () => assert.fail('fresh data must not be fetched again') },
    gecko: { tokenInfo: async () => safeSecurity({ source: 'geckoterminal-info', creatorPct: 2 }) },
  };
  const current = safeSecurity({ source: 'goplus', creatorPct: null });
  const out = await fetchEnrichment({ requests: [request(current)], sources, config: testConfig(), now: START + 60000, errors: [] });
  assert.equal(out.get(address('A')).creatorPct, 2);
});

test('unsafe tokens cost no extra request and unknown tokens raise no warning', async () => {
  const errors = [];
  const sources = {
    goplus: { report: async () => safeSecurity({ source: 'goplus', creatorPct: null, mintAuthority: true }) },
    gecko: { tokenInfo: async () => assert.fail('not needed') },
  };
  await fetchEnrichment({ requests: [request()], sources, config: testConfig(), now: START, errors });
  const unknown = async () => { throw Object.assign(new Error('none'), { kind: 'no-data' }); };
  await fetchEnrichment({ requests: [request()], sources: { goplus: { report: unknown }, gecko: { tokenInfo: unknown } }, config: testConfig(), now: START, errors });
  assert.deepEqual(errors, []);
});

test('error messages include the server explanation', async () => {
  const http = createHttpClient(testConfig(), {
    fetch: async () => ({ ok: false, status: 400, headers: { get: () => null }, text: async () => '{"error":"unable to generate report"}' }),
  });
  await assert.rejects(http.getJson('rugcheck', '/x'), /HTTP 400 \(unable to generate report\)/);
});

test('GoPlus data without a creator share leads to a buy once GeckoTerminal supplies it', async () => {
  const { runCycle } = await import('../src/engine.js');
  const { newState } = await import('../src/persistence.js');
  const config = testConfig();
  const state = newState(config, START);
  let time = START;
  let lookups = 0;
  const current = () => [pool('A', 'NEED', { observedAt: time, createdAt: START - 30 * 60000 })];
  const sources = {
    gecko: {
      newPools: async (page) => (page === 1 ? current() : []),
      pools: async () => current(),
      // The first lookup fails; the retry on the next run succeeds.
      tokenInfo: async () => {
        lookups += 1;
        if (lookups === 1) throw new Error('temporary');
        return safeSecurity({ source: 'geckoterminal-info', creatorPct: 1, fetchedAt: time });
      },
    },
    goplus: { report: async () => safeSecurity({ source: 'goplus', creatorPct: null, fetchedAt: time }) },
  };
  for (let i = 0; i < 3; i += 1) {
    time = START + i * 30 * 60000;
    await runCycle({ state, sources, config, now: time });
  }
  assert.equal(state.positions.open.length, 1);
});

test('a missing holder list is explained, not just called unknown', () => {
  const none = edit((r) => { r.holders = []; });
  assert.equal(none.top10Pct, null);
  assert.equal(none.holderGap, 'no-holder-list');
  const clash = edit((r) => { r.holders[0].percent = '0.001'; });
  assert.equal(clash.holderGap, 'disagree');
  const unreadable = edit((r) => { delete r.holders[0].balance; delete r.holders[0].percent; });
  assert.equal(unreadable.holderGap, 'unreadable');
  assert.equal(parseTokenSecurity(bonk, mint).holderGap, null);
});

test('the buy blocker says why the top-10 share is unknown', async () => {
  const { entryBlockers } = await import('../src/decision-engine.js');
  const config = testConfig();
  const snapshot = pool('A', 'WHY', { observedAt: START, createdAt: START - 60 * 60000 });
  const entry = { security: safeSecurity({ top10Pct: null, holderGap: 'no-holder-list', fetchedAt: START }), history: [] };
  const analysis = { verdict: 'eligible', score: 90, confidence: 1, ageHours: 1 };
  const text = entryBlockers({ entry, snapshot, analysis, config, now: START }).join(' | ');
  assert.match(text, /top 10 wallets \(the data provider has not published/);
});

test('missing facts are asked for again after a few minutes, not after half an hour', async () => {
  let asked = 0;
  const sources = {
    goplus: { report: async () => { asked += 1; return safeSecurity({ source: 'goplus', top10Pct: 20, fetchedAt: START + 11 * 60000 }); } },
    gecko: { tokenInfo: async () => assert.fail('GoPlus answered, so GeckoTerminal is not needed') },
  };
  const config = testConfig();
  const current = safeSecurity({ source: 'goplus', top10Pct: null, holderGap: 'no-holder-list', fetchedAt: START });
  const early = await fetchEnrichment({ requests: [request(current)], sources: { ...sources, gecko: { tokenInfo: async () => null } }, config, now: START + 60000, errors: [] });
  assert.equal(asked, 0, 'too soon to ask again');
  assert.equal(early.get(address('A'))?.top10Pct ?? null, null);
  const later = await fetchEnrichment({ requests: [request(current)], sources, config, now: START + 11 * 60000, errors: [] });
  assert.equal(asked, 1);
  assert.equal(later.get(address('A')).top10Pct, 20);
  assert.equal(later.get(address('A')).holderGap, null);
  assert.equal(later.get(address('A')).fetchedAt, START + 11 * 60000);
});
