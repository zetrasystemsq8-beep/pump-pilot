# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-24 12:45 UTC. The bot has run 5484 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.3290. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$253.76**. You started with $1.00, so that is +25275.99%.
- The bot is holding **5 coins** right now (see "Coins held" below).
- 117 trades finished so far: **17 won, 100 lost**. Profit or loss locked in: $252.79.
- This run found **32 new coins** and made 20 decisions: 0 bought, 0 sold, 4 could not be sold (nobody will buy them), 4 on the watch list, 11 said no.
- The most common reasons for saying no: too little money in the pool (liquidity) (4); too little trading (volume) (4); money drained out of the pool (liquidity) (2).
- **4 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $253.76 (+25275.99%)
- Cash: $253.75. The bot may spend $127.09 of it; $126.66 is kept back as a safety reserve.
- Coins held: 5. Coins sold completely: 117.
- Books check: start $1.00 plus locked-in result $252.79 should equal cash $253.75 plus $0.0374 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0397 at today's prices, about $0.0103 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $252.79
- Profit or loss only on paper (coins not sold yet): -$0.0271. This is not real profit until the coin is sold.
- Costs paid so far: $13.72 (platform fees $3.23, network fees $0.0633, price slippage $10.42)
- Trades won / lost: 17 / 100 (15% won)
- Average result per finished trade: +18672.35%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 93
- Best coin: READTWEET +503.03% (sold)
- Worst coin: GOAT -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**
- Net result after realistic costs: -$1.82 over 114 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.6483. Those extra fees alone cost $1.17, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.02 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0321. Average losing trade: -$0.0164
- Expectancy (average result per trade): -$0.0159 (-151.76% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -161.85%
- Per-trade Sharpe-like ratio: -2.76
- Biggest fall in value from finished trades: 181.8%
- Checks that must all pass before the strategy counts as proven:
  - passed: enough finished trades (114 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3498, win rate 0%
  - no-chase-v1: 92 trades, net -$1.47, win rate 1%

## Finished trades (newest first)
- 78 of 117 finished trades lost almost everything (the coin crashed or its pool was emptied).
- SOLC: bought with a quality score of 96.38/100 and $79,633 in the pool, held 1.6 hours. Result -33.51% (-$0.0042). Highest price reached: +55.09% against the buy price. How it ended: stop-loss: the price fell 99.9% below the buy price; remaining value below the network fee
- SOLC: bought with a quality score of 91.98/100 and $47,448 in the pool, held 55 minutes. Result -53.54% (-$0.0061). Highest price reached: +26.86% against the buy price. How it ended: stop-loss: the price fell 46.9% below the buy price
- 20267: bought with a quality score of 96.25/100 and $73,045 in the pool, held 8.4 hours. Result -33.05% (-$0.0037). Highest price reached: +58.92% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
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

## If this were real money
- Real trades pay extra network fees. Here that would add about $1.27, leaving $251.52 locked in.
- Each coin also needs a refundable deposit of about $0.1235 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- CHRISTMAS: price -99.94% since the buy, spent $0.0046, paper profit or loss -$0.0046, quality score 27.8/100 (selling is being retried) - ABsex9ZDgkCfn5Jas9okgBHYBErpVHsVUDhoV7udvxQo
- SA: price +2.50% since the buy, spent $0.0110, paper profit or loss -$0.0110, quality score 22.6/100 (selling is being retried) - PCmsSSqg5czevoHEoiTppEuk6puchT6nk5ReNYixHdJ
- GOAT: price +0.00% since the buy, spent $0.0102, paper profit or loss -$0.0102, quality score 15.1/100 (selling is being retried) - ScuN8Pg6XL8kAjDcCFNfUatcvZ9tGZJyyaVQKo3FVbc
- Wifmas: price +102.86% since the buy, spent $0.0057, paper profit or loss $0.0046, quality score 95/100 - 4eizd4reZ867PqZgaAkK23z7kPT5yAwgJQ6DTPswfowL
- Clint: price +48.97% since the buy, spent $0.0060, paper profit or loss -$0.0060, quality score 33.85/100 (selling is being retried) - 4MpP69NV1p3FVZmWFZvPB7StMZ5yVE6T9WLgTp8SeDFg

## Watch list
4 coins on the watch list (passed the first checks, waiting for a good moment to buy). 14 more are still being checked.
- CATE: quality score 94.96/100. Why not bought yet: price already rose a lot in the last hour (+98.48%), so it is probably too late - 27haqM8WBMsmp6Sbf7HKmFnCo9eLnqNrHA5YzJJSzgGt
- Shoggoth: quality score 91.81/100. Why not bought yet: price is spiking (+11.85% in 5 minutes), and the bot does not chase sudden jumps - J47imfahXH6GPa4BAUSfk2mMYQJ5F1tkrnw6JdGHBi1x
- PAIR: quality score 79.15/100. Why not bought yet: quality score 79.15/100 (a buy needs 80+ and at least 85% of the data visible; it can see 84%) - 7MwqdroC2H3u1i4pbXWe7cXL9k7ju8YMxW6mTU2DZLBi
- Imagine: quality score 68.14/100. Why not bought yet: quality score 68.14/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - 92SvSEaUn7kEwqjRk3ucRKaKFY2ZDsjrUR9mo7HxJzBM

## What happened this run (run number 5484)
- New coins found: 32
- COULD NOT SELL (practice) CHRISTMAS: stop-loss: the price fell 99.9% below the buy price. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) SA: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) GOAT: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) Clint: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- HOLDING Wifmas: keeping it: +102.86% since the buy, quality score 95/100
- WATCHING CATE: price already rose a lot in the last hour (+98.48%), so it is probably too late; price is already 473% above its lowest recent level, so the bot does not chase it
- WATCHING Shoggoth: price is spiking (+11.85% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+343.03%), so it is probably too late; price is already 318% above its lowest recent level, so the bot does not chase it
- WATCHING PAIR: quality score 79.15/100 (a buy needs 80+ and at least 85% of the data visible; it can see 84%); missing safety facts: share held by the top 10 wallets; price is spiking (+11.51% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot i
- WATCHING Imagine: quality score 68.14/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is spiking (+13.01% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+101.60%), so it is probably too late;
- SKIPPED FOR NOW LION: too little money in the pool (liquidity): $7,384, the bot needs at least $8,000
- SKIPPED FOR NOW KOODO: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW DRILAB: too little money in the pool (liquidity): $7,499, the bot needs at least $8,000
- SKIPPED FOR NOW HYPFRO: too little money in the pool (liquidity): $7,141, the bot needs at least $8,000
- SKIPPED FOR NOW QUAAPE: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW pimamp: too little trading in the last hour (volume): $155.61, the bot needs at least $2,000
- SKIPPED FOR NOW RABBIT: too little money in the pool (liquidity): $7,794, the bot needs at least $8,000
- SKIPPED FOR NOW MAGICIAN: too little trading in the last hour (volume): $124.64, the bot needs at least $2,000
- SKIPPED FOR NOW PAIR: quality score 62.21/100 is below the 65 needed to be watched
- REJECTED FOR GOOD Coin: money in the pool (liquidity) is down 100% from its recent high
- REJECTED FOR GOOD KEKIUS: money in the pool (liquidity) is down 100% from its recent high

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for CHRISTMAS: 1,236 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for SA: 10,425 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for GOAT: 11,199 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support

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
