import { isNum, pct } from './util.js';

/**
 * Detect risk patterns. "hard" flags reject a token (or force an exit);
 * "soft" flags reduce the score. These are heuristics, not proof of fraud.
 */
export function assessRisk(snapshot, security, history, config) {
  const r = config.risk;
  const hard = [];
  const soft = [];
  const flag = (list, code, detail) => list.push({ code, detail });

  if (security) {
    if (security.rugged === true) flag(hard, 'rugged', 'reported as rugged or honeypot');
    if (r.rejectMintAuthority && security.mintAuthority === true) flag(hard, 'mint-authority', 'new supply can still be minted');
    if (r.rejectFreezeAuthority && security.freezeAuthority === true) flag(hard, 'freeze-authority', 'holder accounts can be frozen');
    if (isNum(security.creatorPct) && security.creatorPct > r.maxCreatorPct) {
      flag(hard, 'creator-holdings', `creator holds ${security.creatorPct.toFixed(1)}%`);
    }
    if (isNum(security.top10Pct) && security.top10Pct > r.maxTop10Pct) {
      flag(hard, 'concentration', `top 10 wallets hold ${security.top10Pct.toFixed(1)}%`);
    }
    if (isNum(security.largestHolderPct) && security.largestHolderPct > r.maxSingleHolderPct) {
      flag(hard, 'whale', `one wallet holds ${security.largestHolderPct.toFixed(1)}%`);
    }
    for (const risk of security.risks ?? []) {
      if (r.hardRejectRiskNames.includes(risk.name)) flag(hard, 'provider-risk', risk.name);
      else if (risk.level === 'danger') flag(soft, 'provider-danger', risk.name);
    }
    if (isNum(security.insidersDetected) && security.insidersDetected > r.maxInsidersDetected) {
      flag(soft, 'insiders', `${security.insidersDetected} linked insider wallets reported`);
    }
    if (isNum(security.similarHolderCluster) && security.similarHolderCluster >= r.similarHolderClusterSize) {
      flag(soft, 'holder-cluster', `${security.similarHolderCluster} wallets hold near-identical amounts`);
    }
  }

  const drop = liquidityDropPct(snapshot, history);
  if (drop !== null && drop >= r.maxLiquidityDropPct) flag(hard, 'liquidity-drop', `liquidity down ${drop.toFixed(0)}% from recent high`);

  const h1 = snapshot.txns?.h1 ?? {};
  const m5 = snapshot.txns?.m5 ?? {};
  const trades = (h1.buys ?? 0) + (h1.sells ?? 0);
  if (trades >= r.minTxnsForPatternChecks) {
    if (isNum(h1.buys) && isNum(h1.sells) && h1.sells > h1.buys * r.maxSellBuyRatio) {
      flag(soft, 'sell-pressure', `${h1.sells} sells against ${h1.buys} buys in 1h`);
    }
    if (h1.buyers > 0 && h1.buys / h1.buyers > r.maxBuysPerBuyer) {
      flag(soft, 'repeat-buying', `${(h1.buys / h1.buyers).toFixed(1)} buys per buyer: possible wash or coordinated trading`);
    }
    if (h1.sells > 0 && h1.buys > 20 && h1.sells / h1.buys < 0.05) {
      flag(soft, 'no-sellers', 'almost nobody is selling: possible coordinated buying or sell restriction');
    }
  }
  const volH1 = snapshot.volume?.h1;
  const volM5 = snapshot.volume?.m5;
  if (isNum(volH1) && snapshot.liquidityUsd > 0 && volH1 / snapshot.liquidityUsd > r.maxVolumeToLiquidityH1) {
    flag(soft, 'wash-volume', `1h volume is ${(volH1 / snapshot.liquidityUsd).toFixed(0)}x liquidity`);
  }
  // Spikes are only meaningful once the token has more than 30 minutes of history.
  const ageMin = isNum(snapshot.createdAt) ? (snapshot.observedAt - snapshot.createdAt) / 60000 : null;
  if (ageMin > 30) {
    const windows = Math.min(ageMin, 60) / 5;
    if (isNum(volM5) && volH1 > 0 && (volM5 * windows) / volH1 > r.volumeSpikeMultiple) {
      flag(soft, 'volume-spike', 'abnormal 5-minute volume spike');
    }
    if (isNum(m5.buyers) && h1.buyers > 0 && m5.buyers >= 20 && (m5.buyers * windows) / h1.buyers > r.buyerSurgeMultiple) {
      flag(soft, 'buyer-surge', 'sudden surge in buyer count');
    }
  }
  return { hard, soft };
}

/** Percentage fall from the highest liquidity in recent observations. */
export function liquidityDropPct(snapshot, history = []) {
  if (!isNum(snapshot.liquidityUsd)) return null;
  const previous = history
    .filter((h) => h.poolAddress === snapshot.poolAddress && isNum(h.liquidityUsd))
    .map((h) => h.liquidityUsd);
  if (!previous.length) return null;
  const high = Math.max(...previous);
  return high > 0 ? Math.max(0, ((high - snapshot.liquidityUsd) / high) * 100) : null;
}

/** Portfolio-wide brakes on new entries. */
export function entryHalts({ portfolio, equity, day }, config) {
  const s = config.sizing;
  const halts = [];
  const drawdown = portfolio.peakEquityUsd > 0 ? ((portfolio.peakEquityUsd - equity) / portfolio.peakEquityUsd) * 100 : 0;
  if (drawdown >= s.maxDrawdownHaltPct) halts.push(`drawdown ${pct(-drawdown)} reached the halt limit`);
  if (day.entries >= s.maxEntriesPerDay) halts.push('daily entry limit reached');
  if (-day.realisedPnlUsd >= (portfolio.initialBalanceUsd * s.maxDailyLossPct) / 100) halts.push('daily loss limit reached');
  return halts;
}
