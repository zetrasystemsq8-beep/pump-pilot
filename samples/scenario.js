// SYNTHETIC data for testing the software. These tokens do not exist and the
// results say nothing about how the strategy performs on real markets.
export const START = Date.UTC(2026, 0, 5, 12, 0, 0);
export const STEP = 5 * 60000;

export const address = (letter, tail = 'pump') => `${letter.repeat(44 - tail.length)}${tail}`;

export function pool(letter, symbol, over = {}) {
  const txn = { buys: 240, sells: 160, buyers: 140, sellers: 90 };
  return {
    mint: address(letter),
    poolAddress: address(letter, 'Poo1'),
    dex: 'pumpswap',
    name: `Sample ${symbol}`,
    symbol,
    createdAt: START - 30 * 60000,
    observedAt: START,
    priceUsd: 0.0001,
    marketCapUsd: 100000,
    fdvUsd: 100000,
    liquidityUsd: 45000,
    volume: { m5: 3500, h1: 36000, h6: 36000, h24: 36000 },
    priceChange: { m5: 3, h1: 18, h6: 18, h24: 18 },
    txns: { m5: { buys: 30, sells: 20, buyers: 18, sellers: 12 }, h1: txn, h6: txn, h24: txn },
    solPriceUsd: 80,
    graduation: null,
    source: 'sample',
    ...over,
  };
}

export const safeSecurity = (over = {}) => ({
  source: 'sample', fetchedAt: START, top10Pct: 18, largestHolderPct: 4, creatorPct: 1, creator: null,
  holderCount: 600, mintAuthority: false, freezeAuthority: false, rugged: false, insidersDetected: 0,
  risks: [], similarHolderCluster: 1, ...over,
});

// Price path (multiple of the starting price) for each sample token.
const PATHS = {
  MOON: [1, 1.02, 1.05, 1.15, 1.35, 1.65, 1.9, 2.3, 2.7, 2.6, 1.85, 1.7],
  DUMP: [1, 1.01, 1.03, 0.98, 0.9, 0.68, 0.55, 0.5, 0.45, 0.4, 0.4, 0.4],
  PULL: [1, 1.01, 1.02, 1.04, 1.05, 1.03, 0.9, 0.4, 0.2, 0.1, 0.1, 0.1],
};

export function sampleFrames() {
  const frames = [];
  for (let i = 0; i < PATHS.MOON.length; i += 1) {
    const at = (letter, symbol, over = {}) => {
      const factor = PATHS[symbol]?.[i] ?? 1;
      return pool(letter, symbol, { priceUsd: 0.0001 * factor, observedAt: START + i * STEP, ...over });
    };
    const pools = [
      at('A', 'MOON'),
      at('B', 'DUMP'),
      at('C', 'PULL', i >= 7 ? { liquidityUsd: 6000 } : {}),
      at('D', 'WHALE'),
      at('E', 'THIN', { liquidityUsd: 1500, volume: { m5: 20, h1: 300, h6: 300, h24: 300 } }),
      at('F', 'BLANK'),
    ];
    frames.push({
      time: START + i * STEP,
      pools,
      security: {
        [address('A')]: safeSecurity(),
        [address('B')]: safeSecurity(),
        [address('C')]: safeSecurity(),
        [address('D')]: safeSecurity({ top10Pct: 72, largestHolderPct: 41 }),
        [address('E')]: safeSecurity(),
        // BLANK has no security data at all: the bot must not buy it.
      },
    });
  }
  return frames;
}

/** Settings tweaks that make the sample deterministic. */
export function sampleConfig(config) {
  const copy = structuredClone(config);
  copy.costProfile = 'lab';
  copy.execution.buyFailureProbability = 0;
  copy.execution.sellFailureProbability = 0;
  copy.sizing.maxNewPositionsPerCycle = 5;
  return copy;
}
