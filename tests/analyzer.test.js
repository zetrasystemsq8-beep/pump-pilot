import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeToken, prefilter } from '../src/analyzer.js';
import { assessRisk, liquidityDropPct, entryHalts } from '../src/risk-manager.js';
import { testConfig, pool, safeSecurity, START } from './helpers.js';

const config = testConfig();
const analyze = (over, security = safeSecurity(), history = []) => analyzeToken({ snapshot: pool('A', 'T', over), security, history, config });
const codes = (list) => list.map((f) => f.code);

test('a healthy token with full data is eligible', () => {
  const a = analyze();
  assert.equal(a.verdict, 'eligible');
  assert.equal(a.confidence, 1);
  assert.ok(a.score >= 80 && a.score <= 100);
  assert.equal(Object.values(a.components).reduce((s, c) => s + c.max, 0), 100);
});

test('a weak token is rejected', () => {
  const a = analyze({ liquidityUsd: 5000, volume: { h1: 1200, m5: 100 }, txns: { h1: { buys: 12, sells: 11, buyers: 11, sellers: 9 }, m5: {} } });
  assert.equal(a.verdict, 'reject');
});

test('missing data lowers score and confidence and blocks eligibility', () => {
  const none = analyze({}, null);
  assert.equal(none.components.holders.points, 0);
  assert.equal(none.components.creatorRisk.points, 0);
  assert.ok(none.confidence < config.scoring.minConfidence);
  assert.notEqual(none.verdict, 'eligible');
  const blank = analyze({ liquidityUsd: null, volume: {}, txns: {}, priceChange: {}, createdAt: null }, null);
  assert.equal(blank.score, 0);
  assert.equal(blank.confidence, 0);
});

test('dangerous holder and creator facts reject outright', () => {
  const a = analyze({}, safeSecurity({ top10Pct: 70, largestHolderPct: 30, creatorPct: 40, mintAuthority: true, freezeAuthority: true, rugged: true }));
  assert.equal(a.verdict, 'reject');
  for (const code of ['rugged', 'mint-authority', 'freeze-authority', 'creator-holdings', 'concentration', 'whale']) {
    assert.ok(codes(a.flags.hard).includes(code), code);
  }
  assert.equal(a.riskScore, 1);
});

test('manipulation patterns are flagged and cost points', () => {
  const clean = analyze();
  const dirty = analyze({
    liquidityUsd: 10000,
    volume: { h1: 300000, m5: 200000 },
    txns: { h1: { buys: 900, sells: 20, buyers: 100, sellers: 10 }, m5: { buys: 500, sells: 2, buyers: 90, sellers: 1 } },
    createdAt: START - 3 * 3600000,
  }, safeSecurity({ insidersDetected: 50, similarHolderCluster: 8, risks: [{ name: 'Single holder ownership', level: 'danger' }] }));
  const found = codes(dirty.flags.soft);
  for (const code of ['repeat-buying', 'no-sellers', 'wash-volume', 'volume-spike', 'buyer-surge', 'insiders', 'holder-cluster', 'provider-danger']) {
    assert.ok(found.includes(code), code);
  }
  assert.ok(dirty.score < clean.score);
  assert.ok(dirty.riskScore > clean.riskScore);
});

test('heavy selling and liquidity collapse are detected', () => {
  const flow = { buys: 20, sells: 90, buyers: 15, sellers: 60 };
  assert.ok(codes(assessRisk(pool('A', 'T', { txns: { h1: flow, m5: {} } }), safeSecurity(), [], config).soft).includes('sell-pressure'));
  const history = [{ poolAddress: pool('A', 'T').poolAddress, liquidityUsd: 100000 }];
  assert.equal(liquidityDropPct(pool('A', 'T', { liquidityUsd: 40000 }), history), 60);
  assert.ok(codes(analyze({ liquidityUsd: 40000 }, safeSecurity(), history).flags.hard).includes('liquidity-drop'));
});

test('prefilter refuses missing or thin markets', () => {
  assert.equal(prefilter(pool('A', 'T'), config), null);
  assert.match(prefilter(pool('A', 'T', { liquidityUsd: null }), config), /cannot see/);
  assert.match(prefilter(pool('A', 'T', { liquidityUsd: 100 }), config), /too little money in the pool/);
});

test('portfolio brakes stop new entries', () => {
  const portfolio = { peakEquityUsd: 1, initialBalanceUsd: 1 };
  assert.equal(entryHalts({ portfolio, equity: 1, day: { entries: 0, realisedPnlUsd: 0 } }, config).length, 0);
  assert.equal(entryHalts({ portfolio, equity: 0.8, day: { entries: 99, realisedPnlUsd: -0.1 } }, config).length, 3);
});
