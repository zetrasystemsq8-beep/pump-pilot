// Runs the real engine over recorded or sample market frames instead of live APIs.
import { runCycle } from './engine.js';
import { newState } from './persistence.js';

export function frameSources(getFrame) {
  const unavailable = async () => {
    throw new Error('not available in replay data');
  };
  const stamp = (pool) => ({ ...pool, observedAt: getFrame().time });
  return {
    gecko: {
      newPools: async (page) => (page === 1 ? getFrame().pools.map(stamp) : []),
      pools: async (addresses) => getFrame().pools.filter((p) => addresses.includes(p.poolAddress)).map(stamp),
      tokenInfo: unavailable,
    },
    dex: { pairsForMints: async () => [], latestPumpMints: async () => [] },
    rug: {
      report: async (mint) => {
        const found = getFrame().security?.[mint];
        if (!found) throw new Error('no recorded security data');
        return { ...found, fetchedAt: getFrame().time };
      },
    },
  };
}

export async function replay(frames, config, { onCycle } = {}) {
  const ordered = [...frames].sort((a, b) => a.time - b.time);
  if (!ordered.length) throw new Error('no frames to replay');
  const state = newState(config, ordered[0].time);
  let current = ordered[0];
  const sources = frameSources(() => current);
  const results = [];
  for (const frame of ordered) {
    current = frame;
    const result = await runCycle({ state, sources, config, now: frame.time });
    results.push(result);
    onCycle?.(result);
  }
  return { state, results };
}

export function parseFrames(text) {
  return text.split('\n').filter((line) => line.trim()).map((line, i) => {
    const frame = JSON.parse(line);
    if (!Number.isFinite(frame.time) || !Array.isArray(frame.pools)) throw new Error(`line ${i + 1} is not a snapshot frame`);
    return frame;
  });
}
