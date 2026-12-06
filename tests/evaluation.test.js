import test from 'node:test';
import assert from 'node:assert/strict';
import { tradeMetrics, splitChronologically, walkForward, promotionGate, finishedTrades, evaluate } from '../src/evaluation.js';
import { newState } from '../src/persistence.js';
import { appendTrace, readTrace, traceRow } from '../src/tracelog.js';
import { buildReport } from '../src/reporter.js';
import { testConfig, pool, safeSecurity, START } from './helpers.js';
import { mkdtemp, readdir, writeFile, appendFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const trade = (pnlUsd, i = 0, strategy = 'baseline') => ({ symbol: `T${i}`, strategy, closedAt: START + i * 60000, pnlUsd, returnPct: pnlUsd * 100 });

test('metrics match hand-worked numbers', () => {
  const m = tradeMetrics([trade(0.02), trade(-0.01, 1), trade(0.03, 2), trade(-0.02, 3)], 1);
  assert.equal(m.count, 4);
  assert.equal(m.winRatePct, 50);
  assert.ok(Math.abs(m.netPnlUsd - 0.02) < 1e-12);
  assert.ok(Math.abs(m.profitFactor - 0.05 / 0.03) < 1e-9);
  assert.ok(Math.abs(m.averageWinUsd - 0.025) < 1e-12);
  assert.ok(Math.abs(m.averageLossUsd + 0.015) < 1e-12);
  assert.ok(Math.abs(m.expectancyUsd - 0.005) < 1e-12);
  // equity 1 -> 1.02 -> 1.01 -> 1.04 -> 1.02: the biggest fall is 0.02 from the 1.04 peak
  assert.ok(Math.abs(m.maxDrawdownPct - (0.02 / 1.04) * 100) < 1e-9);
});

test('anything that cannot be worked out is null, never zero or infinite', () => {
  const none = tradeMetrics([], 1);
  assert.deepEqual([none.winRatePct, none.profitFactor, none.expectancyUsd, none.lowerBoundPct, none.sharpeLike], [null, null, null, null, null]);
  const winsOnly = tradeMetrics([trade(0.01), trade(0.02, 1)], 1);
  assert.equal(winsOnly.profitFactor, null, 'no losses yet proves nothing');
  assert.equal(tradeMetrics([trade(0.01)], 1).lowerBoundPct, null, 'one trade has no spread');
});

test('later trades are split off without overlap and without looking ahead', () => {
  const trades = Array.from({ length: 10 }, (_, i) => trade(0.01, i));
  const { earlier, later } = splitChronologically(trades, 0.4);
  assert.equal(earlier.length, 6);
  assert.equal(later.length, 4);
  assert.ok(Math.max(...earlier.map((t) => t.closedAt)) < Math.min(...later.map((t) => t.closedAt)));
  assert.equal(walkForward(trades, 5).length, 5);
  assert.deepEqual(walkForward(trades.slice(0, 3), 5), [], 'too few trades for five windows');
});

const config = testConfig();

test('a few lucky wins never pass the gate', () => {
  const lucky = Array.from({ length: 5 }, (_, i) => trade(0.05, i));
  const gate = promotionGate(lucky, config);
  assert.equal(gate.passed, false);
  assert.match(gate.verdict, /Too early to judge/);
  assert.equal(gate.checks.find((c) => c.name === 'enough finished trades').ok, false);
});

test('enough trades that lose money are called not proven', () => {
  const losing = Array.from({ length: 120 }, (_, i) => trade(i % 3 === 0 ? 0.02 : -0.02, i));
  const gate = promotionGate(losing, config);
  assert.equal(gate.passed, false);
  assert.match(gate.verdict, /NOT PROVEN/);
});

test('a steady, profitable record passes every check', () => {
  const steady = Array.from({ length: 120 }, (_, i) => trade(i % 4 === 0 ? -0.01 : 0.02, i));
  const gate = promotionGate(steady, config);
  assert.equal(gate.passed, true, JSON.stringify(gate.checks.filter((c) => !c.ok)));
  assert.match(gate.verdict, /not permission for real money/);
});

test('profit that came only early is not trusted', () => {
  const early = Array.from({ length: 120 }, (_, i) => trade(i < 60 ? 0.05 : -0.001, i));
  const gate = promotionGate(early, config);
  assert.equal(gate.checks.find((c) => c.name === 'the later trades also make money').ok, false);
  assert.equal(gate.passed, false);
});

test('realistic fees are subtracted from trades made under the lab cost setting', () => {
  const state = newState(config, START);
  state.positions.closed.push({ symbol: 'X', mint: 'M1', closedAt: START + 1, realisedPnlUsd: 0.001, initialCostUsd: 0.01 });
  state.history.trades.push({ id: 'b', side: 'buy', status: 'filled', mint: 'M1' }, { id: 's', side: 'sell', status: 'filled', mint: 'M1' });
  const [t] = finishedTrades(state, config);
  assert.ok(t.pnlUsd < 0.001, 'two transactions with priority fees must cost something');
  const realistic = testConfig((c) => { c.costProfile = 'realistic'; });
  assert.equal(finishedTrades(state, realistic)[0].pnlUsd, 0.001, 'already counted under the realistic setting');
});

test('each strategy is scored on its own trades', () => {
  const state = newState(config, START);
  for (const [i, name] of ['a', 'b', 'a'].entries()) {
    state.positions.closed.push({ symbol: `S${i}`, mint: `M${i}`, strategy: name, closedAt: START + i, realisedPnlUsd: 0.001, initialCostUsd: 0.01 });
  }
  const result = evaluate(state, config);
  assert.deepEqual(Object.keys(result.byStrategy), ['a', 'b']);
  assert.equal(result.byStrategy.a.metrics.count, 2);
  assert.equal(result.overall.metrics.count, 3);
});

test('the report shows the scorecard and the books check without raw jargon', () => {
  const state = newState(config, START);
  const text = buildReport(state, config);
  assert.match(text, /## Scorecard: is the strategy any good\?/);
  assert.match(text, /Too early to judge/);
  assert.match(text, /Books check: .* It balances\./);
  state.portfolio.cashUsd += 0.5;
  assert.match(buildReport(state, config), /IT DOES NOT BALANCE/);
});

test('the data log keeps every new coin, drops old days and ignores damaged lines', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'pp-trace-'));
  const frame = (day, n) => ({ time: Date.UTC(2026, 11, day, 10), pools: Array.from({ length: n }, (_, i) => pool(String.fromCharCode(65 + i), `C${i}`, { observedAt: Date.UTC(2026, 11, day, 10) })), security: {} });
  assert.equal(await appendTrace(dir, frame(1, 3), 2), 3);
  await appendTrace(dir, frame(2, 2), 2);
  await appendTrace(dir, frame(3, 1), 2);
  assert.deepEqual((await readdir(join(dir, 'tracelog'))).sort(), ['2026-12-02.jsonl', '2026-12-03.jsonl']);
  await appendFile(join(dir, 'tracelog', '2026-12-03.jsonl'), '{"t": 1, "m": "half\n');
  const rows = await readTrace(dir);
  assert.equal(rows.length, 3);
  assert.ok(rows.every((r) => Number.isFinite(r.t) && typeof r.m === 'string'));
  assert.deepEqual(await readTrace(join(dir, 'nowhere')), []);
});

test('a log row holds only what was known then, and missing values stay null', () => {
  const row = traceRow(pool('A', 'T', { liquidityUsd: null }), safeSecurity({ top10Pct: null }), START);
  assert.equal(row.l, null);
  assert.equal(row.sec.t10, null);
  assert.equal(row.t, START);
  assert.equal(traceRow(pool('A', 'T'), undefined, START).sec, null);
});
