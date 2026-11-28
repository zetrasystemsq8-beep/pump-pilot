import { readFileSync } from 'node:fs';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { validateConfig } from '../src/config.js';
import { newState } from '../src/persistence.js';
import { analyzeToken } from '../src/analyzer.js';
import { applyBuy } from '../src/portfolio.js';
import { simulateBuy } from '../src/simulator.js';
import { pool, safeSecurity, START, sampleConfig } from '../samples/scenario.js';

export { pool, safeSecurity, START, sampleConfig };
const raw = readFileSync(new URL('../config/settings.json', import.meta.url), 'utf8');

/** Default settings with random failures switched off. */
export function testConfig(change) {
  const config = JSON.parse(raw);
  config.costProfile = 'lab';
  config.execution.buyFailureProbability = 0;
  config.execution.sellFailureProbability = 0;
  change?.(config);
  return validateConfig(config);
}

export const tempDir = () => mkdtemp(join(tmpdir(), 'pumppilot-test-'));

export function openPosition(config, { state = newState(config, START), over = {}, notional = 0.01, id = 'c1-buy' } = {}) {
  const snapshot = pool('A', 'TEST', over);
  const analysis = analyzeToken({ snapshot, security: safeSecurity(), config });
  const fill = simulateBuy({ snapshot, notionalUsd: notional, config, solPriceUsd: 80, tradeId: id });
  const position = applyBuy(state, { id, snapshot, fill, analysis, reason: 'test', config, now: START });
  return { state, position, snapshot, fill, analysis };
}
