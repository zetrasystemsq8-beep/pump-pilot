import test from 'node:test';
import assert from 'node:assert/strict';
import { createHttpClient } from '../src/http.js';
import { createTelegram, splitMessage, buildNotifications } from '../src/telegram.js';
import { newState } from '../src/persistence.js';
import { doctor } from '../src/main.js';
import { testConfig, START } from './helpers.js';

const reply = (status, body = {}, headers = {}) => ({
  ok: status < 300, status, headers: { get: (k) => headers[k] ?? null },
  text: async () => (typeof body === 'string' ? body : JSON.stringify(body)), json: async () => body,
});

function client(responses, change) {
  const calls = [];
  const sleeps = [];
  let time = 0;
  const http = createHttpClient(testConfig(change), {
    fetch: async (url) => {
      calls.push(url);
      const next = responses.length > 1 ? responses.shift() : responses[0];
      if (next instanceof Error) throw next;
      return next;
    },
    sleep: async (ms) => { sleeps.push(ms); time += ms; },
    clock: () => time,
  });
  return { http, calls, sleeps };
}

test('server errors are retried with exponential backoff', async () => {
  const { http, sleeps } = client([reply(500), reply(503), reply(200, { ok: 1 })]);
  assert.deepEqual(await http.getJson('geckoterminal', '/x'), { ok: 1 });
  assert.deepEqual(sleeps, [1000, 2000]);
});

test('network failures give up after the retry limit', async () => {
  const { http, calls } = client([new Error('offline')]);
  await assert.rejects(http.getJson('geckoterminal', '/x'), /network error/);
  assert.equal(calls.length, 3);
});

test('client errors and bad JSON are not retried', async () => {
  const a = client([reply(404)]);
  await assert.rejects(a.http.getJson('geckoterminal', '/x'), /404/);
  const b = client([reply(200, '<html>')]);
  await assert.rejects(b.http.getJson('geckoterminal', '/x'), /not valid JSON/);
  assert.deepEqual([a.calls.length, b.calls.length], [1, 1]);
});

test('Retry-After is honoured and a long one pauses the source', async () => {
  const a = client([reply(429, {}, { 'retry-after': '3' }), reply(200, {})]);
  await a.http.getJson('geckoterminal', '/x');
  assert.deepEqual(a.sleeps, [3000]);
  const b = client([reply(429, {}, { 'retry-after': '600' })]);
  await assert.rejects(b.http.getJson('geckoterminal', '/x'), /429/);
  await assert.rejects(b.http.getJson('geckoterminal', '/y'));
  assert.equal(b.calls.length, 1);
});

test('per-run budget and per-minute limit are enforced', async () => {
  const budget = client([reply(200, {})], (c) => { c.sources.geckoterminal.maxRequestsPerRun = 1; });
  await budget.http.getJson('geckoterminal', '/x');
  await assert.rejects(budget.http.getJson('geckoterminal', '/y'), /budget/);
  const rate = client([reply(200, {})], (c) => { c.sources.geckoterminal.requestsPerMinute = 1; });
  await rate.http.getJson('geckoterminal', '/x');
  await rate.http.getJson('geckoterminal', '/y');
  assert.deepEqual(rate.sleeps, [60000]);
});

test('doctor reports failing data sources', async () => {
  const down = async () => { throw new Error('offline'); };
  const lines = [];
  const ok = await doctor(testConfig(), (l) => lines.push(l), { gecko: { newPools: down } });
  assert.equal(ok, false);
  assert.match(lines[0], /^FAIL/);
});

const env = { TELEGRAM_BOT_TOKEN: '123:SECRET', TELEGRAM_CHAT_ID: '42' };

test('Telegram is optional', async () => {
  const telegram = createTelegram(testConfig(), {}, { fetch: async () => assert.fail('must not call') });
  assert.equal(telegram.enabled, false);
  assert.deepEqual(await telegram.send(['hi']), { sent: 0, failed: 0 });
});

test('Telegram sends plain text to the configured chat', async () => {
  const calls = [];
  const telegram = createTelegram(testConfig(), env, { fetch: async (url, options) => { calls.push({ url, body: JSON.parse(options.body) }); return reply(200); } });
  assert.deepEqual(await telegram.send(['hello']), { sent: 1, failed: 0 });
  assert.equal(calls[0].url, 'https://api.telegram.org/bot123:SECRET/sendMessage');
  assert.deepEqual([calls[0].body.chat_id, calls[0].body.text, calls[0].body.parse_mode], ['42', 'hello', undefined]);
});

test('Telegram failures never throw and never leak the token', async () => {
  const logs = [];
  const telegram = createTelegram(testConfig(), env, {
    fetch: async () => { throw new Error('failed https://api.telegram.org/bot123:SECRET/sendMessage'); },
    log: (l) => logs.push(l),
  });
  assert.deepEqual(await telegram.send(['x']), { sent: 0, failed: 1 });
  assert.ok(!logs.join().includes('SECRET'));
});

test('long messages are split and repeated errors are muted', () => {
  assert.ok(splitMessage(`${'a\n'.repeat(5000)}${'b'.repeat(9000)}`).every((p) => p.length <= 4096));
  const config = testConfig();
  const state = newState(config, START);
  const result = { cycle: 1, events: [{ type: 'buy', text: 'BUY' }, { type: 'tokenDiscovered', text: 'quiet' }], errors: ['HTTP 500 for 123'] };
  const first = buildNotifications({ state, config, result, now: START, summaryText: '' });
  assert.equal(first.length, 2);
  assert.ok(!first.join().includes('quiet'));
  assert.equal(buildNotifications({ state, config, result: { ...result, events: [] }, now: START + 1000, summaryText: '' }).length, 0);
});

test('a minimum gap is kept between two calls to the same service', async () => {
  const c = client([reply(200, {})], (cfg) => { cfg.sources.geckoterminal.minGapMs = 1500; });
  await c.http.getJson('geckoterminal', '/a');
  await c.http.getJson('geckoterminal', '/b');
  assert.deepEqual(c.sleeps, [1500]);
});
