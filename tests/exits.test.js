import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateExit, entryBlockers } from '../src/decision-engine.js';
import { analyzeToken } from '../src/analyzer.js';
import { testConfig, openPosition, pool, safeSecurity, START } from './helpers.js';

const config = testConfig();
const decide = (multiple, { over = {}, position: change = {}, cfg = config, security = safeSecurity(), now = START } = {}) => {
  const position = { ...openPosition(cfg).position, ...change };
  const snapshot = pool('A', 'TEST', { priceUsd: 0.0001 * multiple, ...over });
  const analysis = analyzeToken({ snapshot, security, config: cfg });
  return evaluateExit({ position, snapshot, analysis, config: cfg, now });
};

test('a healthy position is held, but not for longer than the maximum holding period', () => {
  assert.equal(decide(1.1).action, 'hold');
  assert.equal(decide(1.1, { now: START + 23 * 3600000 }).action, 'hold');
  assert.equal(decide(1.1, { now: START + 25 * 3600000 }).code, 'max-holding', 'the default limit is 24 hours');
  const unlimited = testConfig((c) => { c.exit.maxHoldingHours = null; });
  assert.equal(decide(1.1, { cfg: unlimited, now: START + 10 * 86400000 }).action, 'hold');
});

test('stop-loss', () => {
  assert.equal(decide(0.76).action, 'hold');
  const d = decide(0.74);
  assert.deepEqual([d.code, d.fraction, d.protective], ['stop-loss', 1, true]);
});

test('take-profit in stages', () => {
  assert.deepEqual([decide(1.55).code, decide(1.55).fraction], ['take-profit', 0.5]);
  assert.equal(decide(1.55, { position: { takeProfitDone: 1 } }).action, 'hold');
  assert.equal(decide(2.6, { position: { takeProfitDone: 1 } }).fraction, 0.5);
  assert.equal(decide(5.1, { position: { takeProfitDone: 2 } }).fraction, 1);
});

test('trailing stop only after activation', () => {
  assert.equal(decide(0.9, { position: { peakPriceUsd: 0.00012 } }).action, 'hold');
  assert.equal(decide(1.4, { position: { peakPriceUsd: 0.0002, takeProfitDone: 1 } }).code, 'trailing-stop');
});

test('liquidity, risk and selling pressure force exits', () => {
  assert.equal(decide(1, { over: { liquidityUsd: 20000 } }).code, 'liquidity');
  assert.equal(decide(1, { security: safeSecurity({ rugged: true }) }).code, 'risk');
  assert.equal(decide(1, { over: { txns: { h1: { buys: 10, sells: 80, buyers: 9, sellers: 50 }, m5: {} } } }).code, 'sell-pressure');
  assert.equal(decide(1, { over: { liquidityUsd: null }, position: { unknownLiquidityCycles: 2 } }).code, 'liquidity-unknown');
});

test('persistently poor score exits, a single bad reading does not', () => {
  const over = { liquidityUsd: 45000, volume: { h1: 100, m5: 1 }, priceChange: { h1: -19, m5: 0 }, txns: { h1: { buys: 8, sells: 10, buyers: 5, sellers: 8 }, m5: {} } };
  const security = safeSecurity({ top10Pct: 44, largestHolderPct: 14, holderCount: 55, creatorPct: 9.9 });
  const cfg = testConfig((c) => { c.exit.scoreExitBelow = 60; });
  assert.equal(decide(1, { over, security, cfg }).action, 'hold');
  assert.equal(decide(1, { over, security, cfg, position: { lowScoreCycles: 2 } }).code, 'score');
});

test('momentum loss trims once', () => {
  const over = { priceChange: { h1: -25, m5: -1 }, volume: { h1: 36000, m5: 500 } };
  assert.deepEqual([decide(0.9, { over }).code, decide(0.9, { over }).fraction], ['momentum', 0.5]);
  assert.equal(decide(0.9, { over, position: { momentumTrimmed: true } }).action, 'hold');
});

test('optional maximum holding period and retried exits', () => {
  const cfg = testConfig((c) => { c.exit.maxHoldingHours = 1; });
  assert.equal(decide(1.1, { cfg, now: START + 7200000 }).code, 'max-holding');
  assert.equal(decide(1.1, { position: { pendingExit: { code: 'stop-loss', reason: 'earlier' } } }).code, 'stop-loss');
});

test('entry needs observation, fresh safety data and calm momentum', () => {
  const snapshot = pool('A', 'T');
  const analysis = analyzeToken({ snapshot, security: safeSecurity(), config });
  const history = [{ time: START - 600000, priceUsd: 0.0001, liquidityUsd: 45000, poolAddress: snapshot.poolAddress }];
  const check = (over = {}) => entryBlockers({ entry: { security: safeSecurity(), history }, snapshot, analysis, config, now: START, ...over });
  assert.deepEqual(check(), []);
  assert.match(check({ entry: { security: safeSecurity(), history: [] } }).join(), /still observing/);
  assert.match(check({ entry: { security: null, history } }).join(), /no information/);
  assert.match(check({ entry: { security: safeSecurity({ fetchedAt: START - 3600000 * 5 }), history } }).join(), /too old/);
  assert.match(check({ entry: { security: safeSecurity({ creatorPct: null }), history } }).join(), /creator/);
  assert.match(check({ snapshot: pool('A', 'T', { priceChange: { m5: 80, h1: 400 } }) }).join(), /does not chase/);
  assert.match(check({ snapshot: pool('A', 'T', { priceUsd: 0.0002 }) }).join(), /jumped/);
});

test('a moderate liquidity dip below the exit threshold is held', () => {
  const position = openPosition(config).position;
  position.history = [{ poolAddress: position.poolAddress, liquidityUsd: 45000 }];
  const snapshot = pool('A', 'TEST', { liquidityUsd: 29000 });
  const analysis = analyzeToken({ snapshot, security: safeSecurity(), history: position.history, config });
  assert.equal(evaluateExit({ position, snapshot, analysis, config, now: START }).action, 'hold');
});

test('the bot does not chase a coin that is far above its own recent low or already jumped a lot', () => {
  const snapshot = pool('A', 'T', { priceUsd: 0.00016, priceChange: { m5: 3, h1: 20 } });
  const analysis = analyzeToken({ snapshot, security: safeSecurity(), config });
  const history = [
    { time: START - 1200000, priceUsd: 0.0001, liquidityUsd: 45000, poolAddress: snapshot.poolAddress },
    { time: START - 600000, priceUsd: 0.00015, liquidityUsd: 45000, poolAddress: snapshot.poolAddress },
  ];
  const text = entryBlockers({ entry: { security: safeSecurity(), history }, snapshot, analysis, config, now: START }).join(' | ');
  assert.match(text, /60% above its lowest recent level/);
  assert.equal(config.entry.maxPriceChangeM5Pct, 10);
  assert.equal(config.entry.maxPriceChangeH1Pct, 60);
  const calm = pool('A', 'T', { priceUsd: 0.00012, priceChange: { m5: 3, h1: 20 } });
  const calmHistory = [{ time: START - 1200000, priceUsd: 0.0001, liquidityUsd: 45000, poolAddress: calm.poolAddress }];
  assert.doesNotMatch(entryBlockers({ entry: { security: safeSecurity(), history: calmHistory }, snapshot: calm, analysis, config, now: START }).join(' | '), /lowest recent level/);
});

test('a buy is never allowed while the top-10 share is unknown or too high', () => {
  const snapshot = pool('A', 'T');
  const analysis = analyzeToken({ snapshot, security: safeSecurity(), config });
  const history = [{ time: START - 600000, priceUsd: 0.0001, liquidityUsd: 45000, poolAddress: snapshot.poolAddress }];
  const unknown = entryBlockers({ entry: { security: safeSecurity({ top10Pct: null }), history }, snapshot, analysis, config, now: START });
  assert.match(unknown.join(), /missing safety facts/);
  const crowded = analyzeToken({ snapshot, security: safeSecurity({ top10Pct: 100 }), config });
  assert.notEqual(crowded.verdict, 'eligible');
  assert.ok(crowded.flags.hard.length > 0);
});
