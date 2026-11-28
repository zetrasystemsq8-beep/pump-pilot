// Optional notifications. https://core.telegram.org/bots/api#sendmessage
import { createHash } from 'node:crypto';
import { sleep as realSleep, chunk } from './util.js';

const LIMIT = 4000;

export function splitMessage(text) {
  const parts = [];
  let current = '';
  for (const line of text.split('\n').flatMap((l) => (l.length > LIMIT ? chunk([...l], LIMIT).map((c) => c.join('')) : [l]))) {
    if (current && current.length + line.length + 1 > LIMIT) {
      parts.push(current);
      current = line;
    } else current = current ? `${current}\n${line}` : line;
  }
  if (current) parts.push(current);
  return parts;
}

export function createTelegram(config, env = process.env, deps = {}) {
  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = env.TELEGRAM_CHAT_ID?.trim();
  const fetchFn = deps.fetch ?? globalThis.fetch;
  const sleep = deps.sleep ?? realSleep;
  const log = deps.log ?? console.log;
  const enabled = Boolean(config.telegram.enabled && token && chatId);
  const redact = (text) => (token ? String(text).split(token).join('[redacted]') : String(text));

  async function post(text) {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const response = await fetchFn(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
        signal: AbortSignal.timeout(config.http.timeoutMs),
      });
      if (response.ok) return true;
      const body = await response.json().catch(() => ({}));
      const wait = body?.parameters?.retry_after;
      if (response.status === 429 && wait <= 30 && attempt < 2) {
        await sleep(wait * 1000);
        continue;
      }
      throw new Error(`HTTP ${response.status} ${body?.description ?? ''}`);
    }
    return false;
  }

  /** Never throws: a notification problem must not stop the bot. */
  async function send(messages) {
    if (!enabled) return { sent: 0, failed: 0 };
    let sent = 0;
    let failed = 0;
    for (const part of messages.flatMap(splitMessage).slice(0, 10)) {
      try {
        await post(part);
        sent += 1;
      } catch (error) {
        failed += 1;
        log(`Telegram send failed: ${redact(error.message)}`);
      }
    }
    return { sent, failed };
  }

  return { enabled, send, redact };
}

/** Turn one run's events into as few messages as possible. Updates error de-duplication state. */
export function buildNotifications({ state, config, result, now, started = false, summaryText, dailyText = null }) {
  const notify = config.telegram.notify;
  const messages = [];
  if (started && notify.botStarted) messages.push(`PumpPilot started (paper trading only, "${config.costProfile}" costs).`);

  const lines = [];
  const grouped = {};
  for (const e of result.events) (grouped[e.type] ??= []).push(e.text);
  for (const [type, texts] of Object.entries(grouped)) {
    if (!notify[type]) continue;
    lines.push(...texts.slice(0, 10));
    if (texts.length > 10) lines.push(`...and ${texts.length - 10} more (${type})`);
  }
  if (lines.length) messages.push(`PumpPilot (paper)\n${lines.join('\n')}`);

  if (notify.errors && result.errors.length) {
    const sentAt = state.performance.runtime.errorsSent;
    const repeat = config.telegram.errorRepeatMinutes * 60000;
    for (const [key, time] of Object.entries(sentAt)) if (now - time >= repeat) delete sentAt[key];
    const unsent = [...new Set(result.errors)].filter((text) => {
      // Numbers vary between otherwise identical errors.
      const key = createHash('sha1').update(text.replace(/\d+/g, '#')).digest('hex').slice(0, 12);
      if (sentAt[key] !== undefined) return false;
      sentAt[key] = now;
      return true;
    });
    if (unsent.length) messages.push(`PumpPilot warnings\n${unsent.slice(0, 8).join('\n')}`);
  }

  const every = config.telegram.performanceEveryRuns;
  if (notify.performance && every > 0 && result.cycle % every === 0) messages.push(`PumpPilot performance (paper)\n${summaryText}`);
  if (notify.dailySummary && dailyText) messages.push(dailyText.replace(/^#+ /gm, ''));
  return messages;
}
