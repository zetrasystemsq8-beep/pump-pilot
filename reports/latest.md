# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-16 19:10 UTC. The bot has run 3226 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.8474. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$254.28**. You started with $1.00, so that is +25327.83%.
- The bot is holding **1 coin** right now (see "Coins held" below).
- 43 trades finished so far: **12 won, 31 lost**. Profit or loss locked in: $253.29.
- This run found **37 new coins** and made 14 decisions: 0 bought, 0 sold, 1 could not be sold (nobody will buy them), 5 on the watch list, 8 said no.
- The most common reasons for saying no: too little trading (volume) (6); quality score too low (1); too little money in the pool (liquidity) (1).
- **1 problem reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 40 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $254.28 (+25327.83%)
- Cash: $254.28. The bot may spend $127.61 of it; $126.66 is kept back as a safety reserve.
- Coins held: 1. Coins sold completely: 43.
- Books check: start $1.00 plus locked-in result $253.29 should equal cash $254.28 plus $0.0085 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0081 at today's prices, about $0.0000 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $253.29
- Profit or loss only on paper (coins not sold yet): -$0.0085. This is not real profit until the coin is sold.
- Costs paid so far: $13.64 (platform fees $3.22, network fees $0.0273, price slippage $10.40)
- Trades won / lost: 12 / 31 (28% won)
- Average result per finished trade: +50909.88%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 17
- Best coin: BCAT +79.45% (sold)
- Worst coin: ORDILINK -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 40 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$0.5981 over 40 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.1437. Those extra fees alone cost $0.4544, which is why trades this small could never work with real money.
- Win rate: 0% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.00 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: not enough data yet. Average losing trade: -$0.0150
- Expectancy (average result per trade): -$0.0150 (-156.37% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -164.20%
- Per-trade Sharpe-like ratio: -6.19
- Biggest fall in value from finished trades: 59.8%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (40 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3206, win rate 0%
  - no-chase-v1: 18 trades, net -$0.2775, win rate 0%

## Finished trades (newest first)
- 17 of 43 finished trades lost almost everything (the coin crashed or its pool was emptied).
- QBTC: bought with a quality score of 91.49/100 and $56,326 in the pool, held 2.1 hours. Result -38.11% (-$0.0045). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 29.0% below the buy price
- Zach: bought with a quality score of 85.44/100 and $31,745 in the pool, held 2.7 hours. Result -100.00% (-$0.0097). Highest price reached: +2.99% against the buy price. The pool was emptied. How it ended: stop-loss: the price fell 99.3% below the buy price; remaining value below the network fee
- SKYNET: bought with a quality score of 94/100 and $82,394 in the pool, held 6.3 hours. Result -100.00% (-$0.0123). Highest price reached: +976208.45% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- WEIGHTS: bought with a quality score of 90.25/100 and $79,533 in the pool, held 8.3 hours. Result +373590.32% ($40.95). Highest price reached: +1814233193.27% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- HAMX: bought with a quality score of 82.86/100 and $30,432 in the pool, held 45 minutes. Result -38.57% (-$0.0035). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 29.4% below the buy price
- UGR: bought with a quality score of 92.21/100 and $1,499,617 in the pool, held 22.9 hours. Result +40.92% ($0.0049). Highest price reached: +380.36% against the buy price. How it ended: stop-loss: the price fell 43.5% below the buy price
- DOOMSDAY: bought with a quality score of 96.25/100 and $90,979 in the pool, held 35 minutes. Result +836046.42% ($105.30). Highest price reached: +921738.33% against the buy price. How it ended: take-profit: the price is +921738.33% above the buy price, so everything is sold
- G20: bought with a quality score of 90.94/100 and $77,455 in the pool, held 56 minutes. Result +980920.56% ($107.18). Highest price reached: +1062455.77% against the buy price. How it ended: take-profit: the price is +1062455.77% above the buy price, so everything is sold
- SI: bought with a quality score of 88.32/100 and $23,185 in the pool, held 70 minutes. Result -40.14% (-$0.0040). Highest price reached: +25.56% against the buy price. How it ended: stop-loss: the price fell 30.6% below the buy price
- OSCAR: bought with a quality score of 80.09/100 and $23,590 in the pool, held 20 minutes. Result -100.00% (-$0.0083). Highest price reached: +24.54% against the buy price. The pool was emptied. How it ended: stop-loss: the price fell 98.3% below the buy price; remaining value below the network fee
- Hamunigiri: bought with a quality score of 86.2/100 and $23,074 in the pool, held 35 minutes. Result +70.73% ($0.0069). Highest price reached: +154.92% against the buy price. How it ended: trailing stop: the price fell 46.1% from its highest point since the buy
- CALLING: bought with a quality score of 82.24/100 and $19,503 in the pool, held 25 minutes. Result -36.68% (-$0.0032). Highest price reached: +6.37% against the buy price. How it ended: stop-loss: the price fell 26.7% below the buy price
- NBR: bought with a quality score of 94/100 and $92,243 in the pool, held 8.3 hours. Result -33.89% (-$0.0040). Highest price reached: +10151.20% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- PHman: bought with a quality score of 100/100 and $107,338 in the pool, held 7.2 hours. Result -30.71% (-$0.0043). Highest price reached: +13256.63% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- GTA 6: bought with a quality score of 100/100 and $84,250 in the pool, held 6.4 hours. Result -100.00% (-$0.0144). Highest price reached: +1015327.03% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.5456, leaving $252.74 locked in.
- Each coin also needs a refundable deposit of about $0.1103 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- ORDILINK: price +1.50% since the buy, spent $0.0085, paper profit or loss -$0.0085, quality score 21.17/100 (selling is being retried) - A8BjyjKKuD9XvCmNKREACmnkjvHLS9qVGyd2kgPddc3e

## Watch list
5 coins on the watch list (passed the first checks, waiting for a good moment to buy). 14 more are still being checked.
- WINNA: quality score 84.32/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - 83juXVPxxLajHbrr84E5jqkDAVD72k4pxGRwnvhUERZE
- Xmas: quality score 81.91/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - Du64BPcQeh2u1ywGQFNnPqTqzoyy7ZBrKco7iSGypc4P
- TENEO: quality score 76.3/100. Why not bought yet: quality score 76.3/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - EEKw8i912uKz17Mewak4MrYFxoQZhjsowcyPMqxzpump
- SONNY: quality score 74.54/100. Why not bought yet: quality score 74.54/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 12ZPhR7HTCLgWM2gt3491sA4VuquWWMCVRGGzR4xjfFM
- Achi: quality score 66.12/100. Why not bought yet: quality score 66.12/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - Hy9MRK9tM8vFthC66DWQEfg696mp7bAeF2sR51itrpng

## What happened this run (run number 3226)
- New coins found: 37
- COULD NOT SELL (practice) ORDILINK: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- WATCHING TENEO: quality score 76.3/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING WINNA: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot in the last hour (+87.33%), so it is probably too late; price is already 68% above its lowest r
- WATCHING Achi: quality score 66.12/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+19.32
- WATCHING SONNY: quality score 74.54/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING Xmas: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+23.14% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last h
- SKIPPED FOR NOW MOSQ: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW $HAVOC: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW VCF: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW DICE: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW sparky: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW DEGENCLU: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW SPACEX GIFT: quality score 52.91/100 is below the 65 needed to be watched
- SKIPPED FOR NOW SADDLE: too little money in the pool (liquidity): $7,938, the bot needs at least $8,000

## Warnings (problems the bot ran into)
- ignored an impossible-looking price for ORDILINK: 1,012 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support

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
