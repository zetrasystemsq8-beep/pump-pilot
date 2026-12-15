import test from 'node:test';
import assert from 'node:assert/strict';
import { loadConfig } from '../src/config.js';
import { newState } from '../src/persistence.js';
import { checkPrice, isSuspectTrade } from '../src/sanity.js';
import { finishedTrades, suspectTrades } from '../src/evaluation.js';
import { buildReport } from '../src/reporter.js';

const position = { entryPriceUsd: 0.001, lastPriceUsd: 0.002 };
const snap = (priceUsd, extra = {}) => ({ priceUsd, liquidityUsd: 20000, marketCapUsd: 50000, ...extra });

test('normal moves and real drops are believed', async () => {
  const config = await loadConfig('config/settings.json');
  for (const price of [0.0021, 0.01, 0.0005, 0.00001]) {
    const r = checkPrice({ position, snapshot: snap(price), config });
    assert.equal(r.reason, null);
    assert.equal(r.snapshot.priceUsd, price);
  }
});

test('a million-fold jump is ignored and the last believable price is kept', async () => {
  const config = await loadConfig('config/settings.json');
  const r = checkPrice({ position, snapshot: snap(2000), config });
  assert.ok(r.reason);
  assert.equal(r.snapshot.priceUsd, 0.002);
});

test('a price that needs an impossible coin value is ignored', async () => {
  const config = await loadConfig('config/settings.json');
  const r = checkPrice({ position, snapshot: snap(0.0035, { marketCapUsd: 5e10 }), config });
  assert.match(r.reason, /total coin value/);
  assert.equal(r.snapshot.priceUsd, 0.002);
});

test('suspect winners are left out of the scorecard but kept in history, and the report warns', async () => {
  const config = await loadConfig('config/settings.json');
  const state = newState(config, Date.now());
  const mk = (symbol, returnPct, pnl) => ({
    symbol, mint: symbol, strategy: 'no-chase-v1', returnPct, realisedPnlUsd: pnl, initialCostUsd: 0.01, closedAt: Date.now(), closeReason: 'take profit',
  });
  state.positions.closed.push(mk('FAKE', 980920, 107), mk('REAL', -20, -0.002));
  assert.equal(isSuspectTrade(state.positions.closed[0], config), true);
  assert.equal(finishedTrades(state, config).length, 1);
  assert.equal(suspectTrades(state, config).length, 1);
  assert.equal(state.positions.closed.length, 2);
  const text = buildReport(state, config);
  assert.match(text, /some profits look fake/);
  assert.doesNotMatch(text, /Best coin[^\n]*FAKE/i);
});
