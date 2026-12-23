# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-23 16:25 UTC. The bot has run 5236 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.3606. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$253.79**. You started with $1.00, so that is +25279.15%.
- The bot is holding **1 coin** right now (see "Coins held" below).
- 114 trades finished so far: **17 won, 97 lost**. Profit or loss locked in: $252.80.
- This run found **32 new coins** and made 15 decisions: 0 bought, 0 sold, 1 could not be sold (nobody will buy them), 8 on the watch list, 6 said no.
- The most common reasons for saying no: too few buyers (2); quality score too low (2); money drained out of the pool (liquidity) (1).
- **1 problem reported this run** (see "Warnings"). The bot never buys when data is missing.
- **NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $253.79 (+25279.15%)
- Cash: $253.79. The bot may spend $127.13 of it; $126.66 is kept back as a safety reserve.
- Coins held: 1. Coins sold completely: 114.
- Books check: start $1.00 plus locked-in result $252.80 should equal cash $253.79 plus $0.0057 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0049 at today's prices, about $0.0000 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $252.80
- Profit or loss only on paper (coins not sold yet): -$0.0057. This is not real profit until the coin is sold.
- Costs paid so far: $13.71 (platform fees $3.23, network fees $0.0594, price slippage $10.42)
- Trades won / lost: 17 / 97 (15% won)
- Average result per finished trade: +19164.78%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 88
- Best coin: READTWEET +503.03% (sold)
- Worst coin: SOLC -100.00% (written off, could not be sold)

## Scorecard: is the strategy any good?
**NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**
- Net result after realistic costs: -$1.73 over 111 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.6342. Those extra fees alone cost $1.10, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.02 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0325. Average losing trade: -$0.0160
- Expectancy (average result per trade): -$0.0156 (-148.90% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -159.22%
- Per-trade Sharpe-like ratio: -2.68
- Biggest fall in value from finished trades: 173.2%
- Checks that must all pass before the strategy counts as proven:
  - passed: enough finished trades (111 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3414, win rate 0%
  - no-chase-v1: 89 trades, net -$1.39, win rate 1%

## Finished trades (newest first)
- 77 of 114 finished trades lost almost everything (the coin crashed or its pool was emptied).
- SOLC: bought with a quality score of 96.06/100 and $42,231 in the pool, held 7.5 hours. Result -100.00% (-$0.0116). Highest price reached: +17.74% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- FOOD: bought with a quality score of 96.25/100 and $74,639 in the pool, held 6.8 hours. Result -100.00% (-$0.0116). Highest price reached: +92.30% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SOLG: bought with a quality score of 96.25/100 and $72,139 in the pool, held 6.8 hours. Result -100.00% (-$0.0120). Highest price reached: +25.54% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Grinch: bought with a quality score of 96.01/100 and $70,331 in the pool, held 7.3 hours. Result -100.00% (-$0.0126). Highest price reached: +97.44% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- MIRAI: bought with a quality score of 91.98/100 and $37,414 in the pool, held 6.3 hours. Result -100.00% (-$0.0112). Highest price reached: +8.60% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- smuggle: bought with a quality score of 96.25/100 and $99,001 in the pool, held 6.9 hours. Result -27.81% (-$0.0035). Highest price reached: +95.08% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- USFF: bought with a quality score of 92.04/100 and $37,729 in the pool, held 6.2 hours. Result -100.00% (-$0.0118). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- ROBO: bought with a quality score of 95.37/100 and $76,686 in the pool, held 1.8 hours. Result -6.36% (-$0.0009). Highest price reached: +45.05% against the buy price. How it ended: trailing stop: the price fell 26.1% from its highest point since the buy
- ZELDA: bought with a quality score of 96.25/100 and $97,561 in the pool, held 6.1 hours. Result -100.00% (-$0.0120). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- 美绵绵: bought with a quality score of 96.25/100 and $98,098 in the pool, held 6.3 hours. Result -100.00% (-$0.0123). Highest price reached: +6.06% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Grinch: bought with a quality score of 95.63/100 and $70,127 in the pool, held 7.3 hours. Result -100.00% (-$0.0118). Highest price reached: +26.73% against the buy price. How it ended: unable to sell for too long: proceeds would not cover the network fee
- 美绵绵: bought with a quality score of 96.25/100 and $96,677 in the pool, held 6.6 hours. Result -100.00% (-$0.0123). Highest price reached: +36.13% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- BUNK: bought with a quality score of 96.25/100 and $70,424 in the pool, held 7.0 hours. Result -100.00% (-$0.0126). Highest price reached: +23.19% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Grinch: bought with a quality score of 96.24/100 and $67,924 in the pool, held 21 minutes. Result -9.16% (-$0.0011). Highest price reached: +2.67% against the buy price. How it ended: money in the pool (liquidity) fell 100%, so the bot is getting out
- 王甜心: bought with a quality score of 96.25/100 and $97,597 in the pool, held 6.8 hours. Result -27.18% (-$0.0035). Highest price reached: +91.44% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $1.19, leaving $251.61 locked in.
- Each coin also needs a refundable deposit of about $0.1197 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- 20267: price -7.10% since the buy, spent $0.0057, paper profit or loss -$0.0057, quality score 29.94/100 (selling is being retried) - FegJqiAeKHzf1BfpA9DCNhoXv15MSWh3H9HFQNMUNdc

## Watch list
8 coins on the watch list (passed the first checks, waiting for a good moment to buy). 11 more are still being checked.
- CATE: quality score 94/100. Why not bought yet: price is spiking (+14.98% in 5 minutes), and the bot does not chase sudden jumps - AtoWhnbhvVcPEMZRjLDn57SkD4x7wsM1DaJLRXp6gDJH
- DOOMSCROLL: quality score 85/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - 81UjK9DhDEjw8UEAAk4Rc3tBSEUzPdDw7zBwGEFAsu6p
- TESLA: quality score 84.92/100. Why not bought yet: price already rose a lot in the last hour (+65.23%), so it is probably too late - 5T4hsvoWMf5XzZBeGD446Ng8kaPLqLfDr1snRuFbpreg
- USQR: quality score 83.19/100. Why not bought yet: entry candidate - SQhKHvJ1jHjcv5VwifMGvGWHkrPdhAxcB9pkJSApump
- USOV: quality score 82.88/100. Why not bought yet: entry candidate - wNmBGjskgMDKidbKGjCeq5p6NgQJMy83FKbJ2VZpump
- 招财猫: quality score 73.17/100. Why not bought yet: quality score 73.17/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - J9qGGCqUMDvX9UwELfDTkgVKSP4f37dbh7GW2EoyNYg9
- CHIPS: quality score 69.31/100. Why not bought yet: quality score 69.31/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 6FZQmWpojMgGoapJbGZKA8EzKgFQk5Xi2eZCPouov8Tp
- Zclassic: quality score 67.14/100. Why not bought yet: quality score 67.14/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - DZmd6eScAzvuGxZyoGu7ZzJtEEBJk4K5cHLQazFU9Hh5

## What happened this run (run number 5236)
- New coins found: 32
- COULD NOT SELL (practice) 20267: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- WATCHING TESLA: price already rose a lot in the last hour (+65.23%), so it is probably too late; price is already 195% above its lowest recent level, so the bot does not chase it
- WATCHING Zclassic: quality score 67.14/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING DOOMSCROLL: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING CATE: price is spiking (+14.98% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+352.62%), so it is probably too late; price is already 323% above its lowest recent level, so the bot does not chase it
- WATCHING CHIPS: quality score 69.31/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+10.10
- WATCHING 招财猫: quality score 73.17/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+18.09
- WATCHING USQR: the loss limit for today is reached, so new buying is paused
- WATCHING USOV: the loss limit for today is reached, so new buying is paused
- SKIPPED FOR NOW GRINCH: too little trading in the last hour (volume): $127.60, the bot needs at least $2,000
- SKIPPED FOR NOW USFF: too few different buyers in the last hour: 11, the bot needs at least 20
- SKIPPED FOR NOW SELFDEAL: quality score 52.76/100 is below the 65 needed to be watched
- SKIPPED FOR NOW BOT: quality score 57.15/100 is below the 65 needed to be watched
- SKIPPED FOR NOW USQR: too few different buyers in the last hour: 13, the bot needs at least 20
- REJECTED FOR GOOD Pumpscroller: money in the pool (liquidity) is down 38% from its recent high

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests

## Words explained
- **Paper trading:** Practice only. The bot uses pretend money and never touches a real wallet, so nothing here can win or lose real money.
- **Pump.fun coin:** A new coin that anyone can create. Many lose almost all their value quickly, which is why the bot says no to most of them.
- **Pool / liquidity:** The money sitting in a coin's trading pool. It is what lets people buy and sell. If it is small or draining away, selling gets hard or impossible, like a shop with an empty till.
- **Volume:** The total value of coins traded in the last hour. Low volume means few people care about the coin.
- **Buyers:** How many different wallets bought in the last hour.
- **Holders, top-10 and creator share:** Who owns the coins. If a few wallets (or the creator) own most of them, they can sell everything at once and crash the price.
- **Mint authority:** The power to create more of a coin. If someone still has it, they can flood the market and make your coins worth less.
- **Freeze authority:** The power to freeze other people's coins so they cannot be sold. A coin where this is switched on is rejected.
- **Quality score:** A mark out of 100 for how safe and active a coin looks. 80+ can be bought, 65 to 79 goes on the watch list, below 65 is rejected.
- **Data visible (confidence):** How much of the information the bot could actually see. A missing fact earns zero points and is never treated as "safe". A buy needs at least 85% visible.
- **Skipped for now:** The coin failed a check today, but it may be looked at again on a later run.
- **Rejected:** The coin showed a serious warning sign and is dropped for good.
- **Watch list:** Coins that passed the first checks. The bot waits for a calm moment to buy.
- **Stop-loss:** A safety exit. If a coin falls 25% below the buy price, the bot sells everything to stop the loss growing.
- **Take-profit:** Selling part of a winner to lock in the gain: 50% of what is left at +50%, then 50% of what is left at +150%, and everything at +400%.
- **Trailing stop:** After a coin has risen 30%, the bot sells if it then falls 25% from its highest point.
- **Slippage:** The price getting worse because your own buy or sell moves it. It is bigger for small, thin coins.
- **Fees and round-trip cost:** What buying and then selling costs in fees and slippage. If the cost is too close to the possible profit, the bot will not trade.
- **Realised and unrealised:** Realised profit or loss is locked in because the coin was sold. Unrealised is only on paper until the coin is sold, and can vanish.
- **Drawdown:** How far the total value has dropped from its highest point. If it falls too far, the bot pauses new buying.
- **Cost profile:** "lab" is a flattering test with only the basic network fee. "realistic" adds the extra fees and the refundable deposit a real wallet would pay. With a tiny pretend $1, real fees would swallow most of any profit.
- **Win rate:** The share of finished trades that made money. A high win rate alone means little if the losses are bigger than the wins.
- **Profit factor:** Money won divided by money lost. Below 1 means the strategy loses overall. The checks ask for a clear margin above 1.
- **Expectancy:** The average result of one trade after all costs. If it is below zero, trading more only loses more.
- **Later trades (out-of-sample):** The most recent trades are checked separately. A strategy that only worked at the start is not trusted.
- **Sharpe-like ratio:** Average result divided by how much results bounce around. Higher is steadier. It is a per-trade measure, not a yearly Sharpe ratio.
- **Books check:** Proof the pretend accounts add up: cash plus the cost of coins still held equals the start plus the locked-in result.
- **Position size:** How much is spent on one coin: about $0.01, never more than $0.02, and never more than $0.10 across all coins at once.

Data comes from GeckoTerminal, DexScreener and GoPlus.
