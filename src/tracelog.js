// A compact, append-only log of what the bot saw, one line per coin per run.
// It exists so strategies can be tested later on data collected live, with no
// look-ahead (each line only holds what was known at that moment).
// Every newly found coin is logged, including the ones the bot rejected, so the
// log is not limited to coins that happened to look good.
import { appendFile, mkdir, readdir, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { dayKey } from './util.js';

const round = (v, digits = 8) => (typeof v === 'number' && Number.isFinite(v) ? Number(v.toPrecision(digits)) : null);

/** One short row for one coin at one moment. */
export function traceRow(pool, security, time) {
  return {
    t: time,
    m: pool.mint,
    s: pool.symbol,
    p: round(pool.priceUsd),
    l: round(pool.liquidityUsd, 6),
    mc: round(pool.marketCapUsd ?? pool.fdvUsd, 6),
    v1: round(pool.volume?.h1, 6),
    b1: pool.txns?.h1?.buys ?? null,
    s1: pool.txns?.h1?.sells ?? null,
    u1: pool.txns?.h1?.buyers ?? null,
    c5: round(pool.priceChange?.m5, 5),
    c1: round(pool.priceChange?.h1, 5),
    age: typeof pool.createdAt === 'number' ? Math.round((time - pool.createdAt) / 60000) : null,
    sec: security
      ? { t10: round(security.top10Pct, 4), cr: round(security.creatorPct, 4), mint: security.mintAuthority ?? null, frz: security.freezeAuthority ?? null }
      : null,
  };
}

export function traceRows(frame) {
  return frame.pools.map((pool) => traceRow(pool, frame.security?.[pool.mint], frame.time));
}

/** Append this run's rows to today's file and drop files older than the retention period. */
export async function appendTrace(dir, frame, retainDays) {
  const folder = join(dir, 'tracelog');
  await mkdir(folder, { recursive: true });
  const rows = traceRows(frame);
  if (rows.length) await appendFile(join(folder, `${dayKey(frame.time)}.jsonl`), `${rows.map((r) => JSON.stringify(r)).join('\n')}\n`);
  const files = (await readdir(folder)).filter((f) => f.endsWith('.jsonl')).sort();
  for (const file of files.slice(0, Math.max(0, files.length - retainDays))) await rm(join(folder, file));
  return rows.length;
}

/** Read the log back, oldest first. Lines that cannot be read are skipped, never invented. */
export async function readTrace(dir) {
  const folder = join(dir, 'tracelog');
  let files;
  try {
    files = (await readdir(folder)).filter((f) => f.endsWith('.jsonl')).sort();
  } catch {
    return [];
  }
  const rows = [];
  for (const file of files) {
    for (const line of (await readFile(join(folder, file), 'utf8')).split('\n')) {
      if (!line.trim()) continue;
      try {
        const row = JSON.parse(line);
        if (Number.isFinite(row.t) && typeof row.m === 'string') rows.push(row);
      } catch { /* a half-written line is ignored */ }
    }
  }
  return rows.sort((a, b) => a.t - b.t);
}
