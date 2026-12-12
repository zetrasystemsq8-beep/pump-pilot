# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-12 05:10 UTC. The bot has run 1899 times so far.

## In plain words
- Your pretend money is **$0.9215**. You started with $1.00, so that is -7.85%.
- The bot is holding **1 coin** right now (see "Coins held" below).
- 22 trades finished so far: **4 won, 18 lost**. Profit or loss locked in: -$0.0775.
- This run found **37 new coins** and made 17 decisions: 0 bought, 0 sold, 11 on the watch list, 5 said no.
- The most common reasons for saying no: too little money in the pool (liquidity) (3); too little trading (volume) (1); money drained out of the pool (liquidity) (1).
- **1 problem reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 22 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $0.9215 (-7.85%)
- Cash: $0.9109. The bot may spend $0.4109 of it; $0.5000 is kept back as a safety reserve.
- Coins held: 1. Coins sold completely: 22.
- Books check: start $1.00 plus locked-in result -$0.0775 should equal cash $0.9109 plus $0.0117 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0113 at today's prices, about $0.0106 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): -$0.0775
- Profit or loss only on paper (coins not sold yet): -$0.0010. This is not real profit until the coin is sold.
- Costs paid so far: $0.0248 (platform fees $0.0042, network fees $0.0142, price slippage $0.0065)
- Trades won / lost: 4 / 18 (18% won)
- Average result per finished trade: -38.14%
- Biggest fall from the highest value: 7.99%
- Trades that failed to go through: 8
- Best coin: Blip +21.63% (written off, could not be sold)
- Worst coin: NOAF -100.00% (written off, could not be sold)

## Scorecard: is the strategy any good?
**Too early to judge: 22 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$0.3385 over 22 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.0772. Those extra fees alone cost $0.2613, which is why trades this small could never work with real money.
- Win rate: 0% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.00 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: not enough data yet. Average losing trade: -$0.0154
- Expectancy (average result per trade): -$0.0154 (-171.90% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -184.62%
- Per-trade Sharpe-like ratio: -5.65
- Biggest fall in value from finished trades: 33.9%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (22 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)

## Finished trades (newest first)
- 8 of 22 finished trades lost almost everything (the coin crashed or its pool was emptied).
- TOWN: bought with a quality score of 83.43/100 and $101,840 in the pool, held 18.3 hours. Result -35.64% (-$0.0030). Highest price reached: +66.42% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- NOAF: bought with a quality score of 87.56/100 and $76,404 in the pool, held 8.0 hours. Result -100.00% (-$0.0105). Highest price reached: +13.11% against the buy price. How it ended: stop-loss: the price fell 99.9% below the buy price; remaining value below the network fee
- GTA6: bought with a quality score of 86.5/100 and $87,765 in the pool, held 5.8 hours. Result -13.80% (-$0.0013). Highest price reached: +0.00% against the buy price. How it ended: money in the pool (liquidity) fell 100%, so the bot is getting out
- Olive: bought with a quality score of 86.5/100 and $85,476 in the pool, held 15.1 hours. Result -11.91% (-$0.0011). Highest price reached: +0.00% against the buy price. How it ended: serious warning sign: 10 wallets hold 100.0% of all coins (limit 45%)
- ®️: bought with a quality score of 81.08/100 and $36,930 in the pool, held 65 minutes. Result -39.02% (-$0.0030). Highest price reached: +8.04% against the buy price. How it ended: stop-loss: the price fell 27.4% below the buy price
- CATE: bought with a quality score of 81.71/100 and $50,183 in the pool, held 5 minutes. Result -55.78% (-$0.0046). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 47.5% below the buy price
- PCB: bought with a quality score of 84.66/100 and $641,500 in the pool, held 24.0 hours. Result +4.93% ($0.0005). Highest price reached: +18.72% against the buy price. How it ended: held for the maximum time allowed
- RUMORS: bought with a quality score of 87.51/100 and $37,789 in the pool, held 50 minutes. Result -48.14% (-$0.0046). Highest price reached: +18.03% against the buy price. How it ended: stop-loss: the price fell 39.7% below the buy price
- Shitcoin: bought with a quality score of 81.83/100 and $24,744 in the pool, held 20 minutes. Result -48.54% (-$0.0040). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 39.6% below the buy price
- Buffett: bought with a quality score of 87.09/100 and $39,187 in the pool, held 6.6 hours. Result -100.00% (-$0.0096). Highest price reached: +1857.76% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Blip: bought with a quality score of 81.03/100 and $27,585 in the pool, held 11.8 hours. Result +21.63% ($0.0017). Highest price reached: +175.10% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- MEMESTONK: bought with a quality score of 87.92/100 and $38,147 in the pool, held 12.9 hours. Result -34.03% (-$0.0034). Highest price reached: +77.30% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- PJ.2.1: bought with a quality score of 80.85/100 and $19,278 in the pool, held 15 minutes. Result -41.69% (-$0.0032). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 31.4% below the buy price
- PumpFrog: bought with a quality score of 85.77/100 and $78,021 in the pool, held 12.9 hours. Result +15.15% ($0.0015). Highest price reached: +59.47% against the buy price. How it ended: trailing stop: the price fell 30.8% from its highest point since the buy
- FISHBILL: bought with a quality score of 81.29/100 and $18,461 in the pool, held 30 minutes. Result -44.14% (-$0.0035). Highest price reached: +39.99% against the buy price. How it ended: stop-loss: the price fell 33.3% below the buy price

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.2837, leaving -$0.3611 locked in.
- Each coin also needs a refundable deposit of about $0.1184 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $0.0000. Protected reserve: $0.0000. Running costs: $0.0000.

## Coins held right now
- wwwbtc: price +2.11% since the buy, spent $0.0117, paper profit or loss -$0.0010, quality score 92.13/100 - 2Wof1yG9e8pocov1TRoRAqhbUHcbPGsghve2sZyGxpSq

## Watch list
11 coins on the watch list (passed the first checks, waiting for a good moment to buy). 8 more are still being checked.
- HORSE: quality score 91.95/100. Why not bought yet: price already rose a lot in the last hour (+68.44%), so it is probably too late - 7r8BHAyyAdvkYEsa2M72EW86Ni9NQFv9SbopNrVWpump
- SirCat: quality score 85/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - 76mhGvU95i5Ww2Hp6SXoXx14mnnro2bx8E7vgBHGXkhn
- GPT-6.3: quality score 81.24/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - 5WRWVnMCMFWKBaMoMCuZLLFgFULUTUgb9sqkQ28SFdaS
- AMC: quality score 79.52/100. Why not bought yet: quality score 79.52/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 6jt8Hp6w6nBKbMjRFzzmt5ZKFuK2Xr9JxTX1pj8paViV
- ASTRA: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - MAq2ciFWCmWQQwER1hWQXx49EjYg136PyswLwNk3QKJ
- UOF: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - HHVZDCVzFNNmUbfa1YKBEFqqCrPpdyL3xKY3ggvcGcav
- Democat: quality score 77.95/100. Why not bought yet: quality score 77.95/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 8N8VuethFrvF8Wh5ZMGxfYSKCm8Tngnj61bTEZZf6SU9
- UOF: quality score 77.51/100. Why not bought yet: quality score 77.51/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - ag35SaNG2GG1RM7mm59fjPuYjM3ZJ95jQHUaENELk9T
- QEPE: quality score 77.32/100. Why not bought yet: quality score 77.32/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - Bfy37LNpbR4BKBG3awRPb5nzV6nB472Q9z8VsfKjRWNo
- METH: quality score 76.73/100. Why not bought yet: quality score 76.73/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - Gkyorh6cMwuhJaRq8kzVkj56LXmGvZXpqHXcXBsx8XV5
- 404K: quality score 66.79/100. Why not bought yet: quality score 66.79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - BTEszfr5QGaeE6dcXaAdWDmSsqbcmFm5LQPjGujqrXWp

## What happened this run (run number 1899)
- New coins found: 37
- HOLDING wwwbtc: keeping it: +2.11% since the buy, quality score 92.13/100
- WATCHING HORSE: price already rose a lot in the last hour (+68.44%), so it is probably too late; price is already 126% above its lowest recent level, so the bot does not chase it
- WATCHING AMC: quality score 79.52/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING ASTRA: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING Democat: quality score 77.95/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+11.41
- WATCHING UOF: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING QEPE: quality score 77.32/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+13.77
- WATCHING UOF: quality score 77.51/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+10.52
- WATCHING 404K: quality score 66.79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+14.03
- WATCHING SirCat: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING METH: quality score 76.73/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING GPT-6.3: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot in the last hour (+132.69%), so it is probably too late
- SKIPPED FOR NOW $GOAT: too little money in the pool (liquidity): $7,576, the bot needs at least $8,000
- SKIPPED FOR NOW YOUWORLD: too little trading in the last hour (volume): $143.00, the bot needs at least $2,000
- SKIPPED FOR NOW Dog Think: too little money in the pool (liquidity): $5,320, the bot needs at least $8,000
- SKIPPED FOR NOW ROOTS: too little money in the pool (liquidity): $5,748, the bot needs at least $8,000
- REJECTED FOR GOOD SAM: money in the pool (liquidity) is down 80% from its recent high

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
