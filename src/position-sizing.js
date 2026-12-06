import { costsFor } from './config.js';
import { clamp, round, scale, usd } from './util.js';
import { spendableCash, deployedUsd } from './portfolio.js';
import { estimateRoundTripCostPct, networkCosts } from './simulator.js';

const none = (reason) => ({ sizeUsd: 0, reason });

/**
 * Decide how much to buy. Starts at the target size, scales it by quality,
 * liquidity, risk and current exposure, then applies every hard limit.
 */
export function sizePosition({ state, snapshot, analysis, equityUsd, config, solPriceUsd }) {
  const s = config.sizing;
  const sc = config.scoring;
  const { portfolio, positions } = state;
  if (positions.open.length >= s.maxOpenPositions) return none(`already holding the maximum of ${s.maxOpenPositions} coins`);
  if (positions.open.some((p) => p.mint === snapshot.mint)) return none('already holding this coin');
  if (!s.allowReentry && positions.closed.some((p) => p.mint === snapshot.mint)) return none('this coin was traded before, and buying it again is switched off');

  const exposureCap = Math.min(s.maxDeployedUsd, (equityUsd * s.maxExposurePct) / 100);
  const exposureRoom = exposureCap - deployedUsd(positions);

  const quality = 0.9 + 0.4 * scale(analysis.score, sc.entryScore, 100);
  const liquidity = 0.8 + 0.3 * scale(snapshot.liquidityUsd, sc.minLiquidityUsd, sc.fullLiquidityUsd);
  const risk = 1 - 0.4 * analysis.riskScore;
  const crowding = 1 - 0.25 * scale(positions.open.length, 0, s.maxOpenPositions);
  let size = s.targetPositionUsd * quality * liquidity * risk * crowding * analysis.confidence;
  size = clamp(size, 0, s.maxPositionUsd);
  size = Math.min(size, (snapshot.liquidityUsd * s.maxLiquiditySharePct) / 100);

  // Fees and rent also leave the wallet and must fit inside the limits.
  const { txFeeUsd, rentUsd } = networkCosts(config, solPriceUsd);
  const feeRate = 1 + config.execution.platformFeePct / 100;
  size = Math.min(size, (spendableCash(portfolio, config) - txFeeUsd - rentUsd) / feeRate);
  size = Math.min(size, (exposureRoom - txFeeUsd) / feeRate);
  size = Math.floor(size * 1e6) / 1e6;

  if (!(size >= s.minPositionUsd)) {
    return none(`the amount the safety limits allow (${usd(Math.max(0, size))}) is below the minimum trade size (${usd(s.minPositionUsd)})`);
  }
  const costPct = estimateRoundTripCostPct(size, snapshot, config, solPriceUsd);
  const limit = costsFor(config).maxRoundTripCostPct;
  if (costPct > limit) return none(`round-trip cost (fees plus price slippage for buying and then selling) would be ${costPct.toFixed(1)}%, above the ${limit}% limit`);
  const firstTarget = config.exit.takeProfitLevels[0]?.gainPct ?? config.exit.fullTakeProfitPct;
  if (firstTarget !== null && firstTarget !== undefined && costPct >= firstTarget) {
    return none('round-trip cost (fees plus price slippage) would eat the whole first profit target');
  }
  return { sizeUsd: round(size), roundTripCostPct: costPct, reason: 'ok' };
}
