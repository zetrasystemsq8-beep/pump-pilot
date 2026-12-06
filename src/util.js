import { createHash } from 'node:crypto';

/** Strict number parser: missing data stays null and is never silently turned into 0. */
export function num(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string' && value.trim() !== '') {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

export const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const round = (v, dp = 10) => Math.round(v * 10 ** dp) / 10 ** dp;
export const sum = (list, fn = (x) => x) => list.reduce((acc, x) => acc + fn(x), 0);

/** 0 at `zero`, 1 at `full`, linear in between. Works in both directions. */
export function scale(value, zero, full) {
  if (zero === full) return value >= full ? 1 : 0;
  return clamp((value - zero) / (full - zero), 0, 1);
}

/** Deterministic pseudo-random number in [0,1) so that simulations are reproducible. */
export function seededRandom(...parts) {
  const digest = createHash('sha256').update(parts.join('|')).digest();
  return digest.readUInt32BE(0) / 2 ** 32;
}

/** Token names come from strangers: strip control and markup characters before display. */
export function cleanText(value, max = 40) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, '')
    .replace(/[`|<>[\]()*_#\\]/g, '')
    .replace(/:\/\//g, ' ')
    .trim()
    .slice(0, max);
}

/** Like cleanText, but keeps round brackets so the bot's own explanations stay readable. */
export function cleanSentence(value, max = 240) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, '')
    .replace(/[`|<>[\]*_#\\]/g, '')
    .replace(/:\/\//g, ' ')
    .trim()
    .slice(0, max);
}

const ADDRESS = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
export const isAddress = (v) => typeof v === 'string' && ADDRESS.test(v);

export const dayKey = (ms) => new Date(ms).toISOString().slice(0, 10);
export const usd = (v) => (isNum(v) ? `${v < 0 ? '-' : ''}$${Math.abs(v).toFixed(6)}` : 'n/a');
/** Money for people: $1.00, $0.0123, $12,345. */
export const plainUsd = (v) => {
  if (!isNum(v)) return 'n/a';
  const sign = v < 0 ? '-' : '';
  const a = Math.abs(v);
  if (a >= 1000) return `${sign}$${Math.round(a).toLocaleString('en-US')}`;
  return `${sign}$${a.toFixed(a >= 1 ? 2 : 4)}`;
};
export const pct = (v) => (isNum(v) ? `${v >= 0 ? '+' : ''}${v.toFixed(2)}%` : 'n/a');
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}
