import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, rm, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { loadState, saveState, withLock } from '../src/persistence.js';
import { testConfig, tempDir, openPosition, START } from './helpers.js';

const config = testConfig();
async function saved() {
  const dir = await tempDir();
  const { state } = openPosition(config);
  await saveState(dir, state);
  return { dir, state };
}

test('state survives a round trip with no temporary files left', async () => {
  const { dir, state } = await saved();
  const loaded = await loadState(dir, config, START);
  assert.equal(loaded.fresh, false);
  assert.deepEqual(loaded.state, JSON.parse(JSON.stringify(state)));
  assert.ok((await readdir(dir)).every((f) => f.endsWith('.json') && f !== 'journal.json'));
});

test('an empty folder starts a new portfolio', async () => {
  const { state, fresh } = await loadState(await tempDir(), config, START);
  assert.deepEqual([fresh, state.portfolio.cashUsd], [true, 1]);
});

test('damaged state stops the bot instead of resetting it', async () => {
  for (const damage of [
    (dir) => writeFile(join(dir, 'positions.json'), '{"open": ['),
    (dir) => rm(join(dir, 'portfolio.json')),
    (dir) => writeFile(join(dir, 'watchlist.json'), '[]'),
    async (dir) => {
      const p = JSON.parse(await readFile(join(dir, 'portfolio.json'), 'utf8'));
      p.cashUsd = 50;
      await writeFile(join(dir, 'portfolio.json'), JSON.stringify(p));
    },
  ]) {
    const { dir } = await saved();
    await damage(dir);
    await assert.rejects(loadState(dir, config, START), { name: 'Error' });
  }
});

test('an interrupted save is completed from the journal', async () => {
  const { dir } = await saved();
  const good = await readFile(join(dir, 'portfolio.json'), 'utf8');
  await writeFile(join(dir, 'journal.json'), JSON.stringify({ files: { 'portfolio.json': good, '../escape.json': 'x' } }));
  await writeFile(join(dir, 'portfolio.json'), 'half written');
  await loadState(dir, config, START);
  assert.equal(await readFile(join(dir, 'portfolio.json'), 'utf8'), good);
});

test('inconsistent state is never written', async () => {
  const { dir, state } = await saved();
  state.portfolio.cashUsd = 99;
  await assert.rejects(saveState(dir, state), /balance/);
});

test('a second run cannot start while the first holds the lock', async () => {
  const dir = await tempDir();
  await withLock(dir, () => assert.rejects(withLock(dir, async () => {}), /another run/));
  await withLock(dir, async () => {});
});
