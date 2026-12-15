import { readFile } from 'node:fs/promises';
import { isNum } from './util.js';

export class ConfigError extends Error {}

// rule = [type, min, max]
const n = (min = 0, max = Number.MAX_SAFE_INTEGER) => ['number', min, max];
const int = (min = 0, max = Number.MAX_SAFE_INTEGER) => ['int', min, max];
const bool = ['boolean'];
const str = ['string'];
const strings = ['strings'];
const nullable = (rule) => ['nullable', rule];

const costProfile = {
  description: str,
  baseFeeSol: n(0, 1),
  priorityFeeSol: n(0, 1),
  tokenAccountRentSol: n(0, 1),
  maxRoundTripCostPct: n(0, 100),
};
const source = { baseUrl: str, requestsPerMinute: int(1, 600), maxRequestsPerRun: int(0, 200), minGapMs: int(0, 60000) };

const SCHEMA = {
  initialBalanceUsd: n(0.01, 1e9),
  seed: str,
  scanIntervalMinutes: n(1, 1440),
  costProfile: str,
  costProfiles: ['map', costProfile],
  execution: {
    platformFeePct: n(0, 20), baseSlippagePct: n(0, 50), randomSlippagePct: n(0, 50),
    maxBuySlippagePct: n(0, 100), maxSellSlippagePct: n(0, 100),
    buyFailureProbability: n(0, 1), sellFailureProbability: n(0, 1),
    maxSellLiquiditySharePct: n(0.01, 100), minExitLiquidityUsd: n(0), fallbackSolPriceUsd: n(1),
  },
  discovery: {
    dexIds: strings, newPoolPages: int(1, 10), useDexScreenerFallback: bool,
    maxTokenAgeHours: n(0.1), maxWatchHours: n(0.1), maxTracked: int(1, 300),
    maxSeenTokens: int(100, 200000), maxEvaluationsBeforeReject: int(1, 100), maxMissedCyclesForWatch: int(1, 1000),
  },
  enrichment: {
    useGoPlus: bool, useRugCheck: bool, useGeckoTokenInfo: bool,
    maxGoPlusPerCycle: int(0, 100), maxRugCheckPerCycle: int(0, 100),
    maxGeckoInfoPerCycle: int(0, 20), ttlMinutes: n(1), maxAgeForEntryMinutes: n(1), retryIncompleteMinutes: n(1),
  },
  scoring: {
    weights: {
      liquidity: n(0, 100), volume: n(0, 100), buyers: n(0, 100),
      holders: n(0, 100), momentumAge: n(0, 100), creatorRisk: n(0, 100),
    },
    entryScore: n(0, 100), watchScore: n(0, 100), minConfidence: n(0, 1),
    minAgeMinutes: n(0), idealMaxAgeHours: n(0.1),
    minLiquidityUsd: n(0), fullLiquidityUsd: n(1), minVolumeH1Usd: n(0), fullVolumeH1Usd: n(1),
    minBuyersH1: n(0), fullBuyersH1: n(1), softFlagPenalty: n(0, 100),
  },
  risk: {
    idealTop10Pct: n(0, 100), maxTop10Pct: n(0, 100), maxSingleHolderPct: n(0, 100),
    idealCreatorPct: n(0, 100), maxCreatorPct: n(0, 100), minHolders: n(0), fullHolders: n(1),
    maxLiquidityDropPct: n(0, 100), maxVolumeToLiquidityH1: n(0), maxBuysPerBuyer: n(1),
    maxSellBuyRatio: n(0), minTxnsForPatternChecks: n(0), volumeSpikeMultiple: n(1),
    buyerSurgeMultiple: n(1), similarHolderClusterSize: int(2, 100), maxInsidersDetected: n(0),
    rejectMintAuthority: bool, rejectFreezeAuthority: bool, hardRejectRiskNames: strings,
  },
  entry: {
    minObservations: int(1, 100), minObservationGapMinutes: n(0),
    minPriceChangeM5Pct: n(-100, 1000), maxPriceChangeM5Pct: n(-100, 100000),
    minPriceChangeH1Pct: n(-100, 1000), maxPriceChangeH1Pct: n(-100, 100000),
    maxPriceJumpSinceLastCheckPct: n(0), maxAboveRecentLowPct: n(0, 100000),
  },
  sizing: {
    targetPositionUsd: n(0.000001), minPositionUsd: n(0.000001), maxPositionUsd: n(0.000001),
    maxOpenPositions: int(0, 100), maxDeployedUsd: n(0), maxExposurePct: n(0, 100),
    maxLiquiditySharePct: n(0, 100), cashFloorUsd: n(0), allowReentry: bool,
    maxNewPositionsPerCycle: int(0, 100), maxEntriesPerDay: int(0, 10000),
    maxDailyLossPct: n(0, 100), maxDrawdownHaltPct: n(0, 100),
  },
  exit: {
    stopLossPct: n(0.1, 100), takeProfitLevels: ['levels'], fullTakeProfitPct: nullable(n(0.1)),
    trailingStop: { enabled: bool, activationPct: n(0), trailPct: n(0.1, 100) },
    liquidityDropExitPct: n(0.1, 100), scoreExitBelow: n(0, 100), scoreExitCycles: int(1, 100),
    sellBuyRatioExit: n(0.1), minTxnsForSellPressure: n(0), momentumDropH1Pct: n(0.1, 100),
    momentumSellFraction: n(0, 1), maxHoldingHours: nullable(n(0.1)),
    unknownLiquidityExitCycles: int(1, 1000), staleAfterMissedCycles: int(1, 1000),
    writeOffAfterMissedHours: n(1), writeOffUnsellableAfterHours: n(1),
  },
  profitAllocation: { reinvestPct: n(0, 100), protectedReservePct: n(0, 100), operatingReservePct: n(0, 100) },
  http: {
    timeoutMs: int(100, 60000), maxRetries: int(0, 10), backoffBaseMs: int(0, 60000),
    maxBackoffMs: int(0, 120000), runDeadlineMs: int(1000, 600000),
  },
  sources: { geckoterminal: source, dexscreener: source, goplus: source, rugcheck: source },
  telegram: {
    enabled: bool, performanceEveryRuns: int(0), errorRepeatMinutes: n(0),
    notify: {
      botStarted: bool, tokenDiscovered: bool, tokenWatched: bool, buy: bool, sell: bool,
      stopLoss: bool, takeProfit: bool, positionClosed: bool, performance: bool, dailySummary: bool, errors: bool,
    },
  },
  recording: { enabled: bool, retainDays: int(1, 365) },
  tracking: { enabled: bool, retainDays: int(1, 365) },
  sanity: { maxJumpFactor: n(1.5), maxGainFactor: n(2), maxMarketCapUsd: n(1000), maxMarketCapToLiquidity: n(2), suspectReturnPct: n(100) },
  evaluation: {
    minTrades: int(10, 100000), minLaterTrades: int(1, 100000), minProfitFactor: n(1),
    maxDrawdownPct: n(1, 100), outOfSampleFraction: n(0.1, 0.9),
    walkForwardWindows: int(2, 20), minPositiveWindows: int(1, 20),
  },
};

function check(value, rule, path, errors) {
  if (Array.isArray(rule)) {
    const [type, a, b] = rule;
    if (type === 'nullable') {
      if (value !== null) check(value, a, path, errors);
    } else if (type === 'number' || type === 'int') {
      if (!isNum(value) || value < a || value > b || (type === 'int' && !Number.isInteger(value))) {
        errors.push(`${path} must be ${type === 'int' ? 'an integer' : 'a number'} between ${a} and ${b}`);
      }
    } else if (type === 'boolean' || type === 'string') {
      if (typeof value !== type) errors.push(`${path} must be a ${type}`);
    } else if (type === 'strings') {
      if (!Array.isArray(value) || value.some((v) => typeof v !== 'string')) errors.push(`${path} must be a list of strings`);
    } else if (type === 'levels') {
      const ok = Array.isArray(value) && value.every((l, i) =>
        isNum(l?.gainPct) && l.gainPct > 0 && isNum(l?.sellFraction) && l.sellFraction > 0 && l.sellFraction <= 1 &&
        (i === 0 || l.gainPct > value[i - 1].gainPct));
      if (!ok) errors.push(`${path} must be ascending {gainPct, sellFraction} entries`);
    } else if (type === 'map') {
      if (!value || typeof value !== 'object') errors.push(`${path} must be an object`);
      else for (const [key, entry] of Object.entries(value)) check(entry, a, `${path}.${key}`, errors);
    }
    return;
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    errors.push(`${path} must be an object`);
    return;
  }
  for (const key of Object.keys(value)) {
    if (!(key in rule)) errors.push(`${path ? `${path}.` : ''}${key} is not a recognised setting`);
  }
  for (const [key, child] of Object.entries(rule)) {
    check(value[key], child, path ? `${path}.${key}` : key, errors);
  }
}

export function validateConfig(config) {
  const errors = [];
  check(config, SCHEMA, '', errors);
  if (errors.length === 0) {
    const { sizing: s, scoring: sc, profitAllocation: p, risk: r } = config;
    if (!config.costProfiles[config.costProfile]) errors.push(`costProfile "${config.costProfile}" is not defined`);
    if (s.minPositionUsd > s.targetPositionUsd || s.targetPositionUsd > s.maxPositionUsd) {
      errors.push('sizing requires minPositionUsd <= targetPositionUsd <= maxPositionUsd');
    }
    if (sc.watchScore > sc.entryScore) errors.push('scoring.watchScore must not exceed entryScore');
    const totalWeight = Object.values(sc.weights).reduce((a, b) => a + b, 0);
    if (Math.abs(totalWeight - 100) > 1e-9) errors.push(`scoring.weights must add up to 100 (got ${totalWeight})`);
    const total = p.reinvestPct + p.protectedReservePct + p.operatingReservePct;
    if (Math.abs(total - 100) > 1e-9) errors.push(`profitAllocation must add up to 100 (got ${total})`);
    for (const [name, lo, hi] of [
      ['liquidity', sc.minLiquidityUsd, sc.fullLiquidityUsd], ['volume', sc.minVolumeH1Usd, sc.fullVolumeH1Usd],
      ['buyers', sc.minBuyersH1, sc.fullBuyersH1], ['holders', r.minHolders, r.fullHolders],
      ['top10', r.idealTop10Pct, r.maxTop10Pct], ['creator', r.idealCreatorPct, r.maxCreatorPct],
    ]) {
      if (lo >= hi) errors.push(`${name} thresholds: the minimum/ideal value must be below the full/maximum value`);
    }
    for (const [name, src] of Object.entries(config.sources)) {
      if (!src.baseUrl.startsWith('https://')) errors.push(`sources.${name}.baseUrl must start with https://`);
    }
  }
  if (errors.length) throw new ConfigError(`Invalid configuration:\n- ${errors.join('\n- ')}`);
  return config;
}

export async function loadConfig(path = 'config/settings.json', env = process.env) {
  let parsed;
  try {
    parsed = JSON.parse(await readFile(path, 'utf8'));
  } catch (error) {
    throw new ConfigError(`Cannot read ${path}: ${error.message}`);
  }
  if (env.PUMPPILOT_COST_PROFILE) parsed.costProfile = env.PUMPPILOT_COST_PROFILE;
  return validateConfig(parsed);
}

export const costsFor = (config) => config.costProfiles[config.costProfile];
