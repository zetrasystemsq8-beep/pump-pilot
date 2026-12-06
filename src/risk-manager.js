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
    if (security.rugged === true) flag(hard, 'rugged', 'flagged as a possible scam (a coin that cannot be sold or that can be drained)');
    if (r.rejectMintAuthority && security.mintAuthority === true) flag(hard, 'mint-authority', 'the creator can still make more of this coin, which would cut its value (mint authority)');
    if (r.rejectFreezeAuthority && security.freezeAuthority === true) flag(hard, 'freeze-authority', "someone can freeze holders' coins so they cannot be sold (freeze authority)");
    if (isNum(security.creatorPct) && security.creatorPct > r.maxCreatorPct) {
      flag(hard, 'creator-holdings', `the creator still holds ${security.creatorPct.toFixed(1)}% of all coins (limit ${r.maxCreatorPct}%)`);
    }
    if (isNum(security.top10Pct) && security.top10Pct > r.maxTop10Pct) {
      flag(hard, 'concentration', `10 wallets hold ${security.top10Pct.toFixed(1)}% of all coins (limit ${r.maxTop10Pct}%)`);
    }
    if (isNum(security.largestHolderPct) && security.largestHolderPct > r.maxSingleHolderPct) {
      flag(hard, 'whale', `one wallet holds ${security.largestHolderPct.toFixed(1)}% of all coins (limit ${r.maxSingleHolderPct}%)`);
    }
    for (const risk of security.risks ?? []) {
      if (r.hardRejectRiskNames.includes(risk.name)) flag(hard, 'provider-risk', risk.name);
      else if (risk.level === 'danger') flag(soft, 'provider-danger', risk.name);
    }
    if (isNum(security.insidersDetected) && security.insidersDetected > r.maxInsidersDetected) {
      flag(soft, 'insiders', `${security.insidersDetected} wallets that look linked to the creator were reported`);
    }
    if (isNum(security.similarHolderCluster) && security.similarHolderCluster >= r.similarHolderClusterSize) {
      flag(soft, 'holder-cluster', `${security.similarHolderCluster} wallets hold almost identical amounts, which can mean one person owns them all`);
    }
  }

  const drop = liquidityDropPct(snapshot, history);
  if (drop !== null && drop >= r.maxLiquidityDropPct) flag(hard, 'liquidity-drop', `money in the pool (liquidity) is down ${drop.toFixed(0)}% from its recent high`);

  const h1 = snapshot.txns?.h1 ?? {};
  const m5 = snapshot.txns?.m5 ?? {};
  const trades = (h1.buys ?? 0) + (h1.sells ?? 0);
  if (trades >= r.minTxnsForPatternChecks) {
    if (isNum(h1.buys) && isNum(h1.sells) && h1.sells > h1.buys * r.maxSellBuyRatio) {
      flag(soft, 'sell-pressure', `${h1.sells} sales against ${h1.buys} purchases in the last hour`);
    }
    if (h1.buyers > 0 && h1.buys / h1.buyers > r.maxBuysPerBuyer) {
      flag(soft, 'repeat-buying', `each buyer made ${(h1.buys / h1.buyers).toFixed(1)} purchases on average, which can mean fake or coordinated trading`);
    }
    if (h1.sells > 0 && h1.buys > 20 && h1.sells / h1.buys < 0.05) {
      flag(soft, 'no-sellers', 'almost nobody is selling, which can mean coordinated buying or that selling is blocked');
    }
  }
  const volH1 = snapshot.volume?.h1;
  const volM5 = snapshot.volume?.m5;
  if (isNum(volH1) && snapshot.liquidityUsd > 0 && volH1 / snapshot.liquidityUsd > r.maxVolumeToLiquidityH1) {
    flag(soft, 'wash-volume', `last-hour trading is ${(volH1 / snapshot.liquidityUsd).toFixed(0)} times the pool money, which can mean fake trading`);
  }
  // Spikes are only meaningful once the token has more than 30 minutes of history.
  const ageMin = isNum(snapshot.createdAt) ? (snapshot.observedAt - snapshot.createdAt) / 60000 : null;
  if (ageMin > 30) {
    const windows = Math.min(ageMin, 60) / 5;
    if (isNum(volM5) && volH1 > 0 && (volM5 * windows) / volH1 > r.volumeSpikeMultiple) {
      flag(soft, 'volume-spike', 'trading suddenly jumped in the last 5 minutes');
    }
    if (isNum(m5.buyers) && h1.buyers > 0 && m5.buyers >= 20 && (m5.buyers * windows) / h1.buyers > r.buyerSurgeMultiple) {
      flag(soft, 'buyer-surge', 'the number of buyers suddenly surged');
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
  if (drawdown >= s.maxDrawdownHaltPct) halts.push(`total value is ${drawdown.toFixed(1)}% below its highest point, so new buying is paused (drawdown limit)`);
  if (day.entries >= s.maxEntriesPerDay) halts.push('the limit on new buys for today is reached');
  if (-day.realisedPnlUsd >= (portfolio.initialBalanceUsd * s.maxDailyLossPct) / 100) halts.push('the loss limit for today is reached, so new buying is paused');
  return halts;
}
