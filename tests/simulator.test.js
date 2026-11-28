import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateBuy, simulateSell, priceImpact, networkCosts, estimateRoundTripCostPct, liquidationValue } from '../src/simulator.js';
import { testConfig, pool } from './helpers.js';

const config = testConfig((c) => { c.execution.randomSlippagePct = 0; });
const near = (a, b, tolerance = 1e-9) => assert.ok(Math.abs(a - b) < tolerance, `${a} != ${b}`);
const buy = (over = {}) => simulateBuy({ snapshot: pool('A', 'T'), notionalUsd: 0.01, config, solPriceUsd: 80, tradeId: 't', ...over });
const sell = (over = {}) => simulateSell({ snapshot: pool('A', 'T'), quantity: 100, config, solPriceUsd: 80, tradeId: 's', availableCashUsd: 1, ...over });

test('fees: network cost follows the SOL price and falls back safely', () => {
  near(networkCosts(config, 80).txFeeUsd, 0.0004);
  near(networkCosts(config, null).txFeeUsd, 0.00125);
});

test('price impact grows with trade size and is total without liquidity', () => {
  near(priceImpact(100, 20000), 100 / 10100);
  assert.equal(priceImpact(1, 0), 1);
});

test('buy applies slippage, impact and fees', () => {
  const f = buy();
  const fillPrice = 0.0001 * (1 + 0.01 + priceImpact(0.01, 45000));
  near(f.fillPriceUsd, fillPrice, 1e-12);
  near(f.quantity, 0.01 / fillPrice, 1e-6);
  near(f.platformFeeUsd, 0.000125);
  near(f.costUsd, 0.01 + 0.000125 + 0.0004);
  assert.ok(f.slippageCostUsd > 0);
});

test('sell returns less than the market value', () => {
  const f = sell();
  const gross = 0.01 * (1 - 0.01 - priceImpact(0.01, 45000));
  near(f.proceedsUsd, gross * (1 - 0.0125) - 0.0004);
  near(f.grossMidUsd, 0.01);
});

test('an immediate round trip loses money', () => {
  const bought = buy();
  assert.ok(sell({ quantity: bought.quantity }).proceedsUsd < bought.costUsd);
  assert.ok(estimateRoundTripCostPct(0.01, pool('A', 'T'), config, 80) > 12);
});

test('executions can be unavailable', () => {
  assert.equal(buy({ snapshot: pool('A', 'T', { priceUsd: null }) }).ok, false);
  assert.equal(buy({ snapshot: pool('A', 'T', { liquidityUsd: null }) }).ok, false);
  assert.match(sell({ snapshot: pool('A', 'T', { liquidityUsd: 100 }) }).reason, /insufficient liquidity/);
  assert.match(sell({ quantity: 1 }).reason, /network fee/);
  assert.match(buy({ notionalUsd: 5000, snapshot: pool('A', 'T', { liquidityUsd: 20000 }) }).reason, /slippage/);
});

test('large sales are only partly filled', () => {
  const f = sell({ quantity: 1e9 });
  assert.equal(f.partialFill, true);
  near(f.grossMidUsd, 45000 * 0.05, 1e-6);
});

test('failed transactions still cost the network fee', () => {
  const failing = testConfig((c) => { c.execution.buyFailureProbability = 1; c.execution.sellFailureProbability = 1; });
  assert.deepEqual([buy({ config: failing }).ok, buy({ config: failing }).networkFeeUsd], [false, 0.0004]);
  assert.equal(sell({ config: failing, availableCashUsd: 0.0001 }).networkFeeUsd, 0.0001);
});

test('the same trade id always gives the same fill', () => {
  const random = testConfig();
  assert.deepEqual(buy({ config: random }), buy({ config: random }));
  assert.notEqual(buy({ config: random }).fillPriceUsd, buy({ config: random, tradeId: 'other' }).fillPriceUsd);
});

test('unsellable holdings are worth nothing', () => {
  assert.equal(liquidationValue({ quantity: 100, priceUsd: 0.0001, liquidityUsd: null, config }), 0);
});
