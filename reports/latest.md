# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-25 02:30 UTC. The bot has run 5652 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.2758. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$253.71**. You started with $1.00, so that is +25270.67%.
- The bot is holding **6 coins** right now (see "Coins held" below).
- 125 trades finished so far: **18 won, 107 lost**. Profit or loss locked in: $252.75.
- This run found **19 new coins** and made 21 decisions: 0 bought, 0 sold, 4 could not be sold (nobody will buy them), 4 on the watch list, 11 said no.
- The most common reasons for saying no: too little money in the pool (liquidity) (5); too little trading (volume) (4); quality score too low (1).
- **4 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $253.71 (+25270.67%)
- Cash: $253.69. The bot may spend $127.03 of it; $126.66 is kept back as a safety reserve.
- Coins held: 6. Coins sold completely: 125.
- Books check: start $1.00 plus locked-in result $252.75 should equal cash $253.69 plus $0.0648 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0409 at today's prices, about $0.0175 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $252.75
- Profit or loss only on paper (coins not sold yet): -$0.0472. This is not real profit until the coin is sold.
- Costs paid so far: $13.72 (platform fees $3.23, network fees $0.0673, price slippage $10.42)
- Trades won / lost: 18 / 107 (14% won)
- Average result per finished trade: +17475.21%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 99
- Best coin: READTWEET +503.03% (sold)
- Worst coin: KM -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**
- Net result after realistic costs: -$1.95 over 122 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.6755. Those extra fees alone cost $1.28, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.02 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0319. Average losing trade: -$0.0164
- Expectancy (average result per trade): -$0.0160 (-152.67% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -162.18%
- Per-trade Sharpe-like ratio: -2.85
- Biggest fall in value from finished trades: 195.5%
- Checks that must all pass before the strategy counts as proven:
  - passed: enough finished trades (122 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3540, win rate 0%
  - no-chase-v1: 100 trades, net -$1.60, win rate 1%

## Finished trades (newest first)
- 84 of 125 finished trades lost almost everything (the coin crashed or its pool was emptied).
- SI: bought with a quality score of 86.77/100 and $57,580 in the pool, held 1.8 hours. Result -9.52% (-$0.0009). Highest price reached: +40.99% against the buy price. How it ended: trailing stop: the price fell 27.0% from its highest point since the buy
- cabals: bought with a quality score of 85.53/100 and $25,364 in the pool, held 6.8 hours. Result -24.61% (-$0.0023). Highest price reached: +70.84% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- DMR: bought with a quality score of 94.89/100 and $41,943 in the pool, held 6.8 hours. Result -30.79% (-$0.0036). Highest price reached: +57.01% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Clint: bought with a quality score of 96.25/100 and $116,217 in the pool, held 7.0 hours. Result -28.54% (-$0.0034). Highest price reached: +91.16% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- GOAT: bought with a quality score of 90.25/100 and $68,405 in the pool, held 6.3 hours. Result -100.00% (-$0.0102). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- CHRISTMAS: bought with a quality score of 83.49/100 and $96,219 in the pool, held 8.5 hours. Result -34.55% (-$0.0032). Highest price reached: +61.08% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Wifmas: bought with a quality score of 94.8/100 and $192,066 in the pool, held 5.0 hours. Result +64.35% ($0.0073). Highest price reached: +118.16% against the buy price. How it ended: money in the pool (liquidity) fell 40%, so the bot is getting out
- SA: bought with a quality score of 90.25/100 and $75,822 in the pool, held 6.3 hours. Result -100.00% (-$0.0110). Highest price reached: +2.50% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SOLC: bought with a quality score of 96.38/100 and $79,633 in the pool, held 1.6 hours. Result -33.51% (-$0.0042). Highest price reached: +55.09% against the buy price. How it ended: stop-loss: the price fell 99.9% below the buy price; remaining value below the network fee
- SOLC: bought with a quality score of 91.98/100 and $47,448 in the pool, held 55 minutes. Result -53.54% (-$0.0061). Highest price reached: +26.86% against the buy price. How it ended: stop-loss: the price fell 46.9% below the buy price
- 20267: bought with a quality score of 96.25/100 and $73,045 in the pool, held 8.4 hours. Result -33.05% (-$0.0037). Highest price reached: +58.92% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SOLC: bought with a quality score of 96.06/100 and $42,231 in the pool, held 7.5 hours. Result -100.00% (-$0.0116). Highest price reached: +17.74% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- FOOD: bought with a quality score of 96.25/100 and $74,639 in the pool, held 6.8 hours. Result -100.00% (-$0.0116). Highest price reached: +92.30% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SOLG: bought with a quality score of 96.25/100 and $72,139 in the pool, held 6.8 hours. Result -100.00% (-$0.0120). Highest price reached: +25.54% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Grinch: bought with a quality score of 96.01/100 and $70,331 in the pool, held 7.3 hours. Result -100.00% (-$0.0126). Highest price reached: +97.44% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $1.35, leaving $251.41 locked in.
- Each coin also needs a refundable deposit of about $0.1254 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- USOV: price -0.87% since the buy, spent $0.0137, paper profit or loss -$0.0137, quality score 37.32/100 (selling is being retried) - wNmBGjskgMDKidbKGjCeq5p6NgQJMy83FKbJ2VZpump
- FCR: price -0.25% since the buy, spent $0.0098, paper profit or loss -$0.0012, quality score 86.16/100 - 4MvoyHyZbUnsj1yy67n85SuC5QtqZDQUq7D3DQ8ppump
- FSTC: price +8.23% since the buy, spent $0.0087, paper profit or loss -$0.0087, quality score 33.85/100 (selling is being retried) - 1WzFiokkArNTEqCibDLEN8ugTTy5WU7fJfSNEmmdWTT
- ZECT: price +0.00% since the buy, spent $0.0102, paper profit or loss -$0.0013, quality score 52.11/100 - 7vXiL1urABatsQKtEmwzSkkoFgCwgUuzX8uUt5TiYBA
- OLANO: price -99.91% since the buy, spent $0.0113, paper profit or loss -$0.0113, quality score 33.85/100 (selling is being retried) - A8ePa44JfDAs7gizit3LaJqUt4JbYywKTMaghjPxzeP6
- KM: price -95.43% since the buy, spent $0.0110, paper profit or loss -$0.0110, quality score 53.25/100 (selling is being retried) - 15j2xQY9gREKmadG8EYv2YhiJyfo4PPKUtGrBQerp94

## Watch list
4 coins on the watch list (passed the first checks, waiting for a good moment to buy). 15 more are still being checked.
- Capybara: quality score 90.25/100. Why not bought yet: price is spiking (+13.84% in 5 minutes), and the bot does not chase sudden jumps - FDoFuKEBXNrJERsugZdsJm1ujkCtdRE1PFBK98hbRWUd
- PS5: quality score 79.1/100. Why not bought yet: quality score 79.1/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - 8fMLgtM2nDh98Cefiey14yCxPe3dEGxsFGwGcepoz8fG
- GPRO: quality score 77.23/100. Why not bought yet: quality score 77.23/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - Bxmdg8tWfgqYxqDz6kF1PuyqyvAYrtwwhcduTMf7KecZ
- CALL: quality score 69.24/100. Why not bought yet: quality score 69.24/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - Go55WfY2vSMdMy4rAuGhwz4xrTbE9KKrRmU8bpksY9Pc

## What happened this run (run number 5652)
- New coins found: 19
- COULD NOT SELL (practice) USOV: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) FSTC: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) OLANO: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) KM: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- HOLDING FCR: keeping it: -0.25% since the buy, quality score 86.16/100
- HOLDING ZECT: keeping it: +0.00% since the buy, quality score 52.11/100
- WATCHING PS5: quality score 79.1/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is falling right now (-40.69% in the last 5 minutes); price already rose a lot in the last hour (+561.08%), so it is probably too late; price is already 481% 
- WATCHING Capybara: price is spiking (+13.84% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+375.99%), so it is probably too late; price is already 372% above its lowest recent level, so the bot does not chase it
- WATCHING GPRO: quality score 77.23/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price already rose a lot in the last hour (+224.57%), so it is probably too late; price is already 210% above its lowest recent level, so the bot does not chase it
- WATCHING CALL: quality score 69.24/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is spiking (+11.87% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+284.00%), so it is probably too late;
- SKIPPED FOR NOW FCR: too little trading in the last hour (volume): $11.38, the bot needs at least $2,000
- SKIPPED FOR NOW brmxyk: too little money in the pool (liquidity): $6,688, the bot needs at least $8,000
- SKIPPED FOR NOW Btc: too little money in the pool (liquidity): $7,718, the bot needs at least $8,000
- SKIPPED FOR NOW DUCK: too little money in the pool (liquidity): $7,032, the bot needs at least $8,000
- SKIPPED FOR NOW RKTHWR: too little money in the pool (liquidity): $6,599, the bot needs at least $8,000
- SKIPPED FOR NOW COMPAS37: too little trading in the last hour (volume): $78.78, the bot needs at least $2,000
- SKIPPED FOR NOW SamurFROG: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW simonlook: too little trading in the last hour (volume): $939.41, the bot needs at least $2,000
- SKIPPED FOR NOW COSMICTU: too little money in the pool (liquidity): $6,354, the bot needs at least $8,000
- SKIPPED FOR NOW call: quality score 60.54/100 is below the 65 needed to be watched
- REJECTED FOR GOOD $TRASH: money in the pool (liquidity) is down 30% from its recent high

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for USOV: a price far bigger than the money in the pool could support
- ignored an impossible-looking price for FCR: a price far bigger than the money in the pool could support
- ignored an impossible-looking price for FSTC: 71 times the price one check earlier; a price far bigger than the money in the pool could support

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
