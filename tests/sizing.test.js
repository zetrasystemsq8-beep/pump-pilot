import test from 'node:test';
import assert from 'node:assert/strict';
import { sizePosition } from '../src/position-sizing.js';
import { newState } from '../src/persistence.js';
import { testConfig, pool, openPosition, START } from './helpers.js';

const config = testConfig();
const size = (over = {}) => sizePosition({
  state: newState(config, START), snapshot: pool('B', 'NEXT'),
  analysis: { score: 90, riskScore: 0.1, confidence: 1 }, equityUsd: 1, config, solPriceUsd: 80, ...over,
});

test('size depends on score, risk, liquidity and confidence', () => {
  const base = size().sizeUsd;
  assert.ok(base >= 0.008 && base <= 0.02);
  assert.ok(size({ analysis: { score: 100, riskScore: 0, confidence: 1 } }).sizeUsd > base);
  assert.ok(size({ analysis: { score: 90, riskScore: 0.4, confidence: 1 } }).sizeUsd < base);
  assert.ok(size({ snapshot: pool('B', 'N', { liquidityUsd: 10000 }) }).sizeUsd < base);
  assert.ok(size({ analysis: { score: 90, riskScore: 0.1, confidence: 0.9 } }).sizeUsd < base);
});

test('very risky tokens fall below the minimum and are skipped', () => {
  const r = size({ analysis: { score: 80, riskScore: 1, confidence: 0.85 } });
  assert.equal(r.sizeUsd, 0);
  assert.match(r.reason, /below the minimum/);
});

test('no duplicates and no re-entry', () => {
  const { state } = openPosition(config);
  assert.match(size({ state, snapshot: pool('A', 'TEST') }).reason, /already holding this/);
  state.positions.closed.push(state.positions.open.pop());
  assert.match(size({ state, snapshot: pool('A', 'TEST') }).reason, /traded before/);
});

test('position count, exposure and reserves are respected', () => {
  assert.match(sizePosition({
    state: newState(config, START), snapshot: pool('B', 'N'), analysis: { score: 90, riskScore: 0, confidence: 1 },
    equityUsd: 1, config: testConfig((c) => { c.sizing.maxOpenPositions = 0; }), solPriceUsd: 80,
  }).reason, /maximum of/);
  const { state } = openPosition(config);
  state.positions.open[0].costBasisUsd = 0.099;
  assert.equal(size({ state }).sizeUsd, 0);
  const reserved = newState(config, START);
  reserved.portfolio.allocation.protectedReserveUsd = 0.999;
  assert.equal(size({ state: reserved }).sizeUsd, 0);
});

test('spending can never exceed available cash', () => {
  const state = newState(config, START);
  state.portfolio.cashUsd = 0.5001;
  assert.equal(size({ state }).sizeUsd, 0);
});

test('trades whose costs are too high are refused', () => {
  assert.match(size({ solPriceUsd: 1000 }).reason, /round-trip cost/);
  const realistic = testConfig((c) => { c.costProfile = 'realistic'; c.sizing.cashFloorUsd = 0; });
  const r = size({ config: realistic, state: newState(realistic, START) });
  assert.equal(r.sizeUsd, 0);
  assert.match(r.reason, /round-trip cost/);
});
