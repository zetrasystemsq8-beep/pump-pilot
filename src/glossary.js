// Plain-English meanings of the words used in the reports.
// Shared by the report and by docs, so there is one place to fix a definition.

/** Each entry: [term, meaning]. The meanings use the bot's real settings. */
export function glossary(config) {
  const sc = config.scoring;
  const x = config.exit;
  const s = config.sizing;
  const steps = x.takeProfitLevels.map((l) => `${Math.round(l.sellFraction * 100)}% of what is left at +${l.gainPct}%`).join(', then ');
  return [
    ['Paper trading', 'Practice only. The bot uses pretend money and never touches a real wallet, so nothing here can win or lose real money.'],
    ['Pump.fun coin', 'A new coin that anyone can create. Many lose almost all their value quickly, which is why the bot says no to most of them.'],
    ['Pool / liquidity', 'The money sitting in a coin\'s trading pool. It is what lets people buy and sell. If it is small or draining away, selling gets hard or impossible, like a shop with an empty till.'],
    ['Volume', 'The total value of coins traded in the last hour. Low volume means few people care about the coin.'],
    ['Buyers', 'How many different wallets bought in the last hour.'],
    ['Holders, top-10 and creator share', 'Who owns the coins. If a few wallets (or the creator) own most of them, they can sell everything at once and crash the price.'],
    ['Mint authority', 'The power to create more of a coin. If someone still has it, they can flood the market and make your coins worth less.'],
    ['Freeze authority', 'The power to freeze other people\'s coins so they cannot be sold. A coin where this is switched on is rejected.'],
    ['Quality score', `A mark out of 100 for how safe and active a coin looks. ${sc.entryScore}+ can be bought, ${sc.watchScore} to ${sc.entryScore - 1} goes on the watch list, below ${sc.watchScore} is rejected.`],
    ['Data visible (confidence)', `How much of the information the bot could actually see. A missing fact earns zero points and is never treated as "safe". A buy needs at least ${Math.round(sc.minConfidence * 100)}% visible.`],
    ['Skipped for now', 'The coin failed a check today, but it may be looked at again on a later run.'],
    ['Rejected', 'The coin showed a serious warning sign and is dropped for good.'],
    ['Watch list', 'Coins that passed the first checks. The bot waits for a calm moment to buy.'],
    ['Stop-loss', `A safety exit. If a coin falls ${x.stopLossPct}% below the buy price, the bot sells everything to stop the loss growing.`],
    ['Take-profit', `Selling part of a winner to lock in the gain: ${steps}, and everything at +${x.fullTakeProfitPct}%.`],
    ['Trailing stop', `After a coin has risen ${x.trailingStop.activationPct}%, the bot sells if it then falls ${x.trailingStop.trailPct}% from its highest point.`],
    ['Slippage', 'The price getting worse because your own buy or sell moves it. It is bigger for small, thin coins.'],
    ['Fees and round-trip cost', 'What buying and then selling costs in fees and slippage. If the cost is too close to the possible profit, the bot will not trade.'],
    ['Realised and unrealised', 'Realised profit or loss is locked in because the coin was sold. Unrealised is only on paper until the coin is sold, and can vanish.'],
    ['Drawdown', 'How far the total value has dropped from its highest point. If it falls too far, the bot pauses new buying.'],
    ['Cost profile', '"lab" is a flattering test with only the basic network fee. "realistic" adds the extra fees and the refundable deposit a real wallet would pay. With a tiny pretend $1, real fees would swallow most of any profit.'],
    ['Win rate', 'The share of finished trades that made money. A high win rate alone means little if the losses are bigger than the wins.'],
    ['Profit factor', 'Money won divided by money lost. Below 1 means the strategy loses overall. The checks ask for a clear margin above 1.'],
    ['Expectancy', 'The average result of one trade after all costs. If it is below zero, trading more only loses more.'],
    ['Later trades (out-of-sample)', 'The most recent trades are checked separately. A strategy that only worked at the start is not trusted.'],
    ['Sharpe-like ratio', 'Average result divided by how much results bounce around. Higher is steadier. It is a per-trade measure, not a yearly Sharpe ratio.'],
    ['Books check', 'Proof the pretend accounts add up: cash plus the cost of coins still held equals the start plus the locked-in result.'],
    ['Position size', `How much is spent on one coin: about ${usd2(s.targetPositionUsd)}, never more than ${usd2(s.maxPositionUsd)}, and never more than ${usd2(s.maxDeployedUsd)} across all coins at once.`],
  ];
}

const usd2 = (v) => `$${v.toFixed(2)}`;

export function glossaryLines(config) {
  return glossary(config).map(([term, meaning]) => `- **${term}:** ${meaning}`);
}
