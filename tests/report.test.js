import test from 'node:test';
import assert from 'node:assert/strict';
import { loadConfig } from '../src/config.js';
import { replay } from '../src/replay.js';
import { sampleFrames, sampleConfig } from '../samples/scenario.js';
import { buildReport, reasonGroup } from '../src/reporter.js';
import { glossary } from '../src/glossary.js';
import { newState } from '../src/persistence.js';

async function run() {
  const config = sampleConfig(await loadConfig('config/settings.json'));
  let second;
  const { state } = await replay(sampleFrames(), config, { onCycle: (r) => { if (r.cycle === 2) second = r; } });
  return { config, state, second };
}

test('the report explains itself in plain words', async () => {
  const { config, state, second } = await run();
  const text = buildReport(state, config, { result: second });
  for (const heading of ['## In plain words', '## Your pretend money', '## Words explained', 'PAPER TRADING ONLY']) {
    assert.ok(text.includes(heading), `missing ${heading}`);
  }
  assert.match(text, /BOUGHT \(practice\)/);
  assert.match(text, /SKIPPED FOR NOW/);
  assert.doesNotMatch(text, /REJECT-FOR-NOW|top10Pct|creatorPct|\bn\/a\b/);
  assert.doesNotMatch(text, /\$\d+\.\d{6}\b/, 'money should not show six decimals');
});

test('an empty portfolio says nothing has been bought, not that something is wrong', async () => {
  const config = await loadConfig('config/settings.json');
  const text = buildReport(newState(config, Date.now()), config);
  assert.match(text, /not holding any coins/);
  assert.match(text, /not bought anything yet/);
  assert.match(text, /Too early to judge/);
});

test('every glossary entry has a term and a meaning, using the real settings', async () => {
  const config = await loadConfig('config/settings.json');
  const entries = glossary(config);
  assert.ok(entries.length >= 15);
  for (const [term, meaning] of entries) assert.ok(term && meaning.length > 20, term);
  const text = entries.map((e) => e.join(' ')).join('\n');
  assert.ok(text.includes(`${config.exit.stopLossPct}%`));
  assert.ok(!text.includes('undefined') && !text.includes('NaN'));
});

test('reasons are grouped under easy headings', () => {
  assert.equal(reasonGroup('too little money in the pool (liquidity): $10, the bot needs at least $8,000'), 'too little money in the pool (liquidity)');
  assert.equal(reasonGroup('money in the pool (liquidity) is down 55% from its recent high'), 'money drained out of the pool (liquidity)');
  assert.equal(reasonGroup('something new'), 'other reasons');
});

test('finished trades are listed with how each one ended', async () => {
  const { config, state, second } = await run();
  assert.ok(state.positions.closed.length > 0, 'the sample scenario should close some trades');
  const text = buildReport(state, config, { result: second });
  assert.match(text, /## Finished trades \(newest first\)/);
  assert.match(text, /of \d+ finished trades? lost almost everything/);
  assert.match(text, /bought with a quality score of \d+(\.\d+)?\/100/);
  assert.match(text, /How it ended: /);
  assert.doesNotMatch(text, /undefined|NaN/);
});

test('a sale that could not go through is labelled as such, and the fee impact is explained', async () => {
  const { config, state } = await run();
  const text = buildReport(state, config, {
    result: { cycle: 9, discovered: 1, errors: [], decisions: [{ action: 'sell-failed', symbol: 'DEAD', reason: 'stop-loss. The practice sale could not go through (no liquidity), so the bot keeps trying' }] },
  });
  assert.match(text, /COULD NOT SELL \(practice\) DEAD/);
  assert.doesNotMatch(text, /SOLD \(practice\) DEAD/);
  assert.match(text, /1 could not be sold/);
  assert.match(text, /before the extra fees a real wallet would pay/);
});

test('a coin that could not be sold is called written off, not sold', async () => {
  const config = await loadConfig('config/settings.json');
  const state = newState(config, Date.now());
  state.positions.closed.push(
    { symbol: 'GOOD', returnPct: 5, closeReason: 'trailing stop', realisedPnlUsd: 0.0005, initialCostUsd: 0.01, closedAt: 2 },
    { symbol: 'DEAD', returnPct: -100, closeReason: 'unable to sell for too long: insufficient liquidity to sell', realisedPnlUsd: -0.01, initialCostUsd: 0.01, closedAt: 1 },
  );
  const text = buildReport(state, config);
  assert.match(text, /Worst coin: DEAD -100\.00% \(written off, could not be sold\)/);
  assert.match(text, /Best coin: GOOD .*\(sold\)/);
  assert.match(text, /can be lower than the win count above/);
});
