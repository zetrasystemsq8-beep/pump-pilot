// PAPER TRADING ONLY. This file computes imaginary fills. There is no wallet,
// no key, no signing and no way to send a transaction anywhere.
import { costsFor } from './config.js';
import { isNum, round, seededRandom, clamp } from './util.js';

export function networkCosts(config, solPriceUsd) {
  const c = costsFor(config);
  const sol = isNum(solPriceUsd) && solPriceUsd > 0 ? solPriceUsd : config.execution.fallbackSolPriceUsd;
  return {
    solPriceUsd: sol,
    txFeeUsd: round((c.baseFeeSol + c.priorityFeeSol) * sol),
    rentUsd: round(c.tokenAccountRentSol * sol),
  };
}

/** Constant-product approximation: pool liquidity is split half and half. */
export function priceImpact(tradeUsd, liquidityUsd) {
  if (!(liquidityUsd > 0)) return 1;
  const side = liquidityUsd / 2;
  return tradeUsd / (side + tradeUsd);
}

/** Expected cost of buying then immediately selling, as a % of the position size. */
export function estimateRoundTripCostPct(sizeUsd, snapshot, config, solPriceUsd) {
  const e = config.execution;
  const { txFeeUsd } = networkCosts(config, solPriceUsd);
  const slip = (e.baseSlippagePct + e.randomSlippagePct / 2) / 100;
  const impact = priceImpact(sizeUsd, snapshot.liquidityUsd);
  const proportional = 2 * (e.platformFeePct / 100 + slip + impact);
  return (proportional + (2 * txFeeUsd) / sizeUsd) * 100;
}

const failed = (reason, feeUsd = 0) => ({ ok: false, reason, networkFeeUsd: feeUsd });

export function simulateBuy({ snapshot, notionalUsd, config, solPriceUsd, tradeId }) {
  const e = config.execution;
  if (!snapshot || !isNum(snapshot.priceUsd) || snapshot.priceUsd <= 0) return failed('price unavailable');
  if (!(snapshot.liquidityUsd > 0)) return failed('liquidity unavailable');
  if (!(notionalUsd > 0)) return failed('invalid size');
  const { txFeeUsd, rentUsd } = networkCosts(config, solPriceUsd);
  // A transaction that is submitted and fails still pays the network fee.
  if (seededRandom(config.seed, tradeId, 'fail') < e.buyFailureProbability) return failed('transaction failed (simulated)', txFeeUsd);
  const impact = priceImpact(notionalUsd, snapshot.liquidityUsd);
  const slippage = (e.baseSlippagePct + seededRandom(config.seed, tradeId, 'slip') * e.randomSlippagePct) / 100;
  if ((impact + slippage) * 100 > e.maxBuySlippagePct) return failed('slippage tolerance exceeded', txFeeUsd);
  const fillPriceUsd = snapshot.priceUsd * (1 + slippage + impact);
  const quantity = notionalUsd / fillPriceUsd;
  const platformFeeUsd = round((notionalUsd * e.platformFeePct) / 100);
  return {
    ok: true,
    quantity,
    midPriceUsd: snapshot.priceUsd,
    fillPriceUsd,
    notionalUsd: round(notionalUsd),
    platformFeeUsd,
    networkFeeUsd: txFeeUsd,
    rentUsd,
    // Value lost to slippage and price impact compared with the observed price.
    slippageCostUsd: round(notionalUsd - quantity * snapshot.priceUsd),
    costUsd: round(notionalUsd + platformFeeUsd + txFeeUsd),
  };
}

/** Estimate what selling `quantity` would really return right now (no randomness). */
export function liquidationValue({ quantity, priceUsd, liquidityUsd, config, solPriceUsd }) {
  if (!isNum(priceUsd) || !(liquidityUsd >= config.execution.minExitLiquidityUsd)) return 0;
  const e = config.execution;
  const mid = quantity * priceUsd;
  const slip = (e.baseSlippagePct + e.randomSlippagePct / 2) / 100;
  const gross = mid * clamp(1 - priceImpact(mid, liquidityUsd) - slip, 0, 1);
  const { txFeeUsd } = networkCosts(config, solPriceUsd);
  return Math.max(0, round(gross * (1 - e.platformFeePct / 100) - txFeeUsd));
}

export function simulateSell({ snapshot, quantity, config, solPriceUsd, tradeId, availableCashUsd = 0 }) {
  const e = config.execution;
  if (!snapshot || !isNum(snapshot.priceUsd) || snapshot.priceUsd <= 0) return failed('price unavailable');
  if (!isNum(snapshot.liquidityUsd)) return failed('liquidity unavailable');
  if (snapshot.liquidityUsd < e.minExitLiquidityUsd) return failed('insufficient liquidity to sell');
  if (!(quantity > 0)) return failed('nothing to sell');
  const { txFeeUsd } = networkCosts(config, solPriceUsd);

  // Large sales relative to the pool are only partly filled.
  const maxMid = (snapshot.liquidityUsd * e.maxSellLiquiditySharePct) / 100;
  const filled = Math.min(quantity, maxMid / snapshot.priceUsd);
  const mid = filled * snapshot.priceUsd;
  const impact = priceImpact(mid, snapshot.liquidityUsd);
  const slippage = (e.baseSlippagePct + seededRandom(config.seed, tradeId, 'slip') * e.randomSlippagePct) / 100;
  const gross = mid * clamp(1 - impact - slippage, 0, 1);
  const platformFeeUsd = round((gross * e.platformFeePct) / 100);
  const net = round(gross - platformFeeUsd - txFeeUsd);
  // Selling for less than the fee is only possible if spare cash can cover it.
  if (net <= 0) return failed('proceeds would not cover the network fee');
  if (seededRandom(config.seed, tradeId, 'fail') < e.sellFailureProbability) {
    return failed('transaction failed (simulated)', Math.min(txFeeUsd, availableCashUsd));
  }
  if ((impact + slippage) * 100 > e.maxSellSlippagePct) {
    return failed('slippage tolerance exceeded', Math.min(txFeeUsd, availableCashUsd));
  }
  return {
    ok: true,
    quantity: filled,
    partialFill: filled < quantity * (1 - 1e-9),
    midPriceUsd: snapshot.priceUsd,
    fillPriceUsd: gross / filled,
    grossMidUsd: round(mid),
    platformFeeUsd,
    networkFeeUsd: txFeeUsd,
    slippageCostUsd: round(mid - gross),
    proceedsUsd: net,
  };
}
