import { mkdir, readFile, writeFile, rename, rm, open, readdir, appendFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { newPortfolio, checkInvariant } from './portfolio.js';
import { isNum, dayKey } from './util.js';

export class StateError extends Error {}

const FILES = {
  portfolio: 'portfolio.json',
  positions: 'positions.json',
  history: 'trade-history.json',
  seen: 'seen-tokens.json',
  watchlist: 'watchlist.json',
  performance: 'performance.json',
  strategy: 'strategy.json',
};
const JOURNAL = 'journal.json';

const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const VALIDATORS = {
  portfolio: (v) => ['initialBalanceUsd', 'cashUsd', 'realisedPnlUsd', 'peakEquityUsd', 'cycle'].every((k) => isNum(v[k]))
    && object(v.totals) && object(v.allocation),
  positions: (v) => Array.isArray(v.open) && Array.isArray(v.closed) && v.open.every((p) =>
    typeof p.mint === 'string' && ['quantity', 'costBasisUsd', 'entryPriceUsd', 'rentUsd'].every((k) => isNum(p[k]) && p[k] >= 0)),
  history: (v) => Array.isArray(v.trades) && v.trades.every((t) => typeof t.id === 'string'),
  seen: (v) => object(v.tokens),
  watchlist: (v) => object(v.tokens),
  performance: (v) => object(v.daily) && object(v.runtime),
  strategy: (v) => object(v),
};

export function newState(config, now) {
  return {
    portfolio: newPortfolio(config, now),
    positions: { open: [], closed: [] },
    history: { trades: [] },
    seen: { tokens: {} },
    watchlist: { tokens: {} },
    performance: { daily: {}, runtime: { lastDailyReport: null, errorsSent: {} } },
    strategy: {},
  };
}

/** Write to a temporary file, flush it, then rename: readers never see half a file. */
export async function writeFileAtomic(path, text) {
  const temp = `${path}.${process.pid}.tmp`;
  const handle = await open(temp, 'w');
  try {
    await handle.writeFile(text, 'utf8');
    await handle.sync();
  } finally {
    await handle.close();
  }
  await rename(temp, path);
}

const serialise = (value) => `${JSON.stringify(value, null, 1)}\n`;

async function readOptional(path) {
  try {
    return await readFile(path, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

/** Finish a save that was interrupted after its journal was written. */
async function recover(dir) {
  const text = await readOptional(join(dir, JOURNAL));
  if (text === null) return;
  let journal;
  try {
    journal = JSON.parse(text);
  } catch {
    throw new StateError(`${JOURNAL} is corrupted. Restore the data folder from git history.`);
  }
  for (const [name, content] of Object.entries(journal.files ?? {})) {
    if (Object.values(FILES).includes(name)) await writeFileAtomic(join(dir, name), content);
  }
  await rm(join(dir, JOURNAL), { force: true });
}

export async function loadState(dir, config, now) {
  await mkdir(dir, { recursive: true });
  await recover(dir);
  const texts = {};
  for (const [key, file] of Object.entries(FILES)) texts[key] = await readOptional(join(dir, file));
  const present = Object.values(texts).filter((t) => t !== null).length;
  if (present === 0) return { state: newState(config, now), fresh: true };
  // Some files present but not others means damage. Never silently reset a portfolio.
  const state = {};
  for (const [key, file] of Object.entries(FILES)) {
    if (texts[key] === null) throw new StateError(`${file} is missing. Restore it from git history.`);
    let value;
    try {
      value = JSON.parse(texts[key]);
    } catch {
      throw new StateError(`${file} is not valid JSON. Restore it from git history.`);
    }
    if (!object(value) || !VALIDATORS[key](value)) throw new StateError(`${file} failed validation. Restore it from git history.`);
    state[key] = value;
  }
  try {
    checkInvariant(state);
  } catch (error) {
    throw new StateError(error.message);
  }
  return { state, fresh: false };
}

export async function saveState(dir, state) {
  checkInvariant(state);
  const files = {};
  for (const [key, file] of Object.entries(FILES)) {
    if (!VALIDATORS[key](state[key])) throw new StateError(`refusing to save invalid ${file}`);
    files[file] = serialise(state[key]);
  }
  await mkdir(dir, { recursive: true });
  // The journal is the commit point for the whole group of files.
  await writeFileAtomic(join(dir, JOURNAL), JSON.stringify({ files }));
  for (const [file, content] of Object.entries(files)) await writeFileAtomic(join(dir, file), content);
  await rm(join(dir, JOURNAL), { force: true });
}

/** Prevent two local runs from touching the same data folder. */
export async function withLock(dir, fn, staleMs = 15 * 60000) {
  await mkdir(dir, { recursive: true });
  const path = join(dir, 'run.lock');
  try {
    await writeFile(path, String(process.pid), { flag: 'wx' });
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    const info = await stat(path);
    if (Date.now() - info.mtimeMs < staleMs) throw new StateError(`another run is active (delete ${path} if it is not)`);
    await writeFile(path, String(process.pid));
  }
  try {
    return await fn();
  } finally {
    await rm(path, { force: true });
  }
}

/** Optional recording of market snapshots, used later by the backtest replay. */
export async function recordSnapshots(dir, frame, retainDays) {
  const folder = join(dir, 'snapshots');
  await mkdir(folder, { recursive: true });
  await appendFile(join(folder, `${dayKey(frame.time)}.jsonl`), `${JSON.stringify(frame)}\n`);
  const files = (await readdir(folder)).filter((f) => f.endsWith('.jsonl')).sort();
  for (const file of files.slice(0, Math.max(0, files.length - retainDays))) await rm(join(folder, file));
}
