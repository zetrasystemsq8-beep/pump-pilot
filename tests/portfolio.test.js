import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applySell, applyFailure, writeOff, applyBuy, allocateProfits, updateEquity, summarise, checkInvariant, spendableCash, newPortfolio,
} from '../src/portfolio.js';
import { simulateSell } from '../src/simulator.js';
import { testConfig, openPosition, pool, START } from './helpers.js';

const config = testConfig();
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} != ${b}`);
const sellAt = (position, multiple, fraction = 1) => simulateSell({
  snapshot: pool('A', 'TEST', { priceUsd: 0.0001 * multiple }), quantity: position.quantity * fraction,
  config, solPriceUsd: 80, tradeId: `s${multiple}`,
});

test('a purchase moves cash into a position', () => {
  const { state, position, fill } = openPosition(config);
  near(state.portfolio.cashUsd, 1 - fill.costUsd);
  assert.equal(position.costBasisUsd, fill.costUsd);
  assert.equal(state.history.trades.length, 1);
  checkInvariant(state);
});

test('unrealised gains are not counted as realised profit', () => {
  const { state, position } = openPosition(config);
  position.lastPriceUsd = 0.0003;
  const s = summarise(state, config);
  assert.ok(s.unrealisedPnlUsd > 0);
  assert.equal(s.realisedPnlUsd, 0);
  near(s.equityUsd, s.cashUsd + s.liquidationValueUsd);
  assert.ok(s.liquidationValueUsd < s.markValueUsd);
});

test('partial then full sale keeps the books balanced', () => {
  const { state, position, fill } = openPosition(config);
  const first = sellAt(position, 2, 0.5);
  const t1 = applySell(state, { id: 'a', position, fill: first, reason: 'tp', config, now: START });
  near(t1.costBasisUsd, fill.costUsd / 2);
  near(t1.realisedPnlUsd, first.proceedsUsd - fill.costUsd / 2);
  checkInvariant(state);
  const second = sellAt(position, 3);
  applySell(state, { id: 'b', position, fill: second, reason: 'exit', config, now: START });
  checkInvariant(state);
  assert.equal(state.positions.open.length, 0);
  near(state.portfolio.realisedPnlUsd, first.proceedsUsd + second.proceedsUsd - fill.costUsd);
  near(state.portfolio.cashUsd, 1 + state.portfolio.realisedPnlUsd);
  const s = summarise(state, config);
  assert.deepEqual([s.wins, s.losses, s.winRatePct], [1, 0, 100]);
  assert.ok(s.grossRealisedPnlUsd > s.realisedPnlUsd);
  near(s.grossRealisedPnlUsd - s.totalCostsUsd, s.realisedPnlUsd);
});

test('rent is locked and returned', () => {
  const rentConfig = testConfig((c) => { c.costProfile = 'realistic'; });
  const { state, position } = openPosition(rentConfig);
  assert.ok(position.rentUsd > 0.1);
  checkInvariant(state);
  const fill = simulateSell({ snapshot: pool('A', 'TEST', { priceUsd: 0.001 }), quantity: position.quantity, config: rentConfig, solPriceUsd: 80, tradeId: 'r' });
  applySell(state, { id: 'r', position, fill, reason: 'x', config: rentConfig, now: START });
  checkInvariant(state);
  near(state.portfolio.cashUsd, 1 + state.portfolio.realisedPnlUsd);
});

test('failed sales and write-offs are losses', () => {
  const { state, position, fill } = openPosition(config);
  applyFailure(state, { id: 'f', side: 'sell', position, fill: { networkFeeUsd: 0.0004, reason: 'x' }, reason: 'stop', config, now: START });
  checkInvariant(state);
  writeOff(state, { id: 'w', position, reason: 'gone', config, now: START });
  checkInvariant(state);
  near(state.portfolio.realisedPnlUsd, -(fill.costUsd + 0.0004));
  near(state.positions.closed[0].realisedPnlUsd, state.portfolio.realisedPnlUsd);
  assert.equal(summarise(state, config).losses, 1);
});

test('duplicates and overspending are impossible', () => {
  const { state, fill, snapshot, analysis } = openPosition(config);
  const again = { id: 'other', snapshot, fill, analysis, reason: 'x', config, now: START };
  assert.throws(() => applyBuy(state, again), /already open/);
  assert.throws(() => applyBuy(state, { ...again, id: 'c1-buy' }), /duplicate trade/);
  assert.throws(() => applyBuy(state, { ...again, snapshot: pool('B', 'B'), fill: { ...fill, costUsd: 5 } }), /insufficient cash/);
  checkInvariant(state);
});

test('profits are split 50/30/20 only above the previous high', () => {
  const p = newPortfolio(config, START);
  p.realisedPnlUsd = 0.1;
  allocateProfits(p, config);
  const first = { ...p.allocation };
  near(first.reinvestUsd, 0.05);
  near(first.protectedReserveUsd, 0.03);
  near(first.operatingReserveUsd, 0.02);
  p.realisedPnlUsd = 0.05;
  allocateProfits(p, config);
  p.realisedPnlUsd = 0.1;
  allocateProfits(p, config);
  assert.deepEqual(p.allocation, first);
  p.cashUsd = 1.1;
  near(spendableCash(p, config), 1.1 - 0.5);
  assert.equal(p.initialBalanceUsd, 1);
});

test('maximum drawdown is remembered', () => {
  const { state, position } = openPosition(config);
  updateEquity(state, config, START);
  position.lastPriceUsd = 0.001;
  updateEquity(state, config, START);
  const peak = state.portfolio.peakEquityUsd;
  position.lastPriceUsd = 0.00001;
  const s = updateEquity(state, config, START);
  near(state.portfolio.maxDrawdownPct, Math.round(((peak - s.equityUsd) / peak) * 100 * 1e6) / 1e6);
});
