# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-07 05:30 UTC. The bot has run 459 times so far.

## In plain words
- Your pretend money is **$0.9757**. You started with $1.00, so that is -2.43%.
- The bot is holding **1 coin** right now (see "Coins held" below).
- 6 trades finished so far: **1 won, 5 lost**. Profit or loss locked in: -$0.0235.
- This run found **38 new coins** and made 18 decisions: 0 bought, 0 sold, 9 on the watch list, 8 said no.
- The most common reasons for saying no: too little trading (volume) (4); money drained out of the pool (liquidity) (2); quality score too low (1).
- **1 problem reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 6 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $0.9757 (-2.43%)
- Cash: $0.9666. The bot may spend $0.4666 of it; $0.5000 is kept back as a safety reserve.
- Coins held: 1. Coins sold completely: 6.
- Books check: start $1.00 plus locked-in result -$0.0235 should equal cash $0.9666 plus $0.0099 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0098 at today's prices, about $0.0092 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): -$0.0235
- Profit or loss only on paper (coins not sold yet): -$0.0007. This is not real profit until the coin is sold.
- Costs paid so far: $0.0072 (platform fees $0.0012, network fees $0.0039, price slippage $0.0020)
- Trades won / lost: 1 / 5 (17% won)
- Average result per finished trade: -41.64%
- Biggest fall from the highest value: 2.68%
- Trades that failed to go through: 2
- Best coin: Buffett +19.61% (sold)
- Worst coin: A=NUS -100.00% (sold)

## Scorecard: is the strategy any good?
**Too early to judge: 6 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$0.0979 over 6 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.0235. Those extra fees alone cost $0.0744, which is why trades this small could never work with real money.
- Win rate: 0%
- Profit factor: 0.00 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: not enough data yet. Average losing trade: -$0.0163
- Expectancy (average result per trade): -$0.0163 (-176.99% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -191.53%
- Per-trade Sharpe-like ratio: -9.74
- Biggest fall in value from finished trades: 9.8%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (6 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - passed: losses stay small (the biggest fall stays under 20%)

## Finished trades (newest first)
- 3 of 6 finished trades lost almost everything (the coin crashed or its pool was emptied).
- クマ: bought with a quality score of 86.35/100 and $54,081 in the pool, held 8.3 hours. Result -35.36% (-$0.0033). Highest price reached: +60.56% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- WBTC: bought with a quality score of 90.05/100 and $42,729 in the pool, held 70 minutes. Result -36.51% (-$0.0038). Highest price reached: +24.26% against the buy price. How it ended: stop-loss: the price fell 26.6% below the buy price
- Buffett: bought with a quality score of 80.86/100 and $37,185 in the pool, held 8.4 hours. Result +19.61% ($0.0016). Highest price reached: +157.22% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Datacat: bought with a quality score of 84.54/100 and $44,726 in the pool, held 10 minutes. Result -42.97% (-$0.0039). Highest price reached: +9.19% against the buy price. How it ended: stop-loss at -33.52%
- Pinu: bought with a quality score of 88.5/100 and $32,716 in the pool, held 20 minutes. Result -54.63% (-$0.0056). Highest price reached: +0.00% against the buy price. How it ended: stop-loss at -46.46%
- A=NUS: bought with a quality score of 81.89/100 and $33,142 in the pool, held 15 minutes. Result -100.00% (-$0.0086). Highest price reached: +26.74% against the buy price. How it ended: stop-loss at -98.80%; remaining value below the network fee

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.0783, leaving -$0.1018 locked in.
- Each coin also needs a refundable deposit of about $0.1264 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $0.0000. Protected reserve: $0.0000. Running costs: $0.0000.

## Coins held right now
- PumpFrog: price +5.41% since the buy, spent $0.0099, paper profit or loss -$0.0007, quality score 89.72/100 - ATSgEAfycVBsUFTZ4ncryqnpphh6WckJnywc8fEKpump

## Watch list
9 coins on the watch list (passed the first checks, waiting for a good moment to buy). 9 more are still being checked.
- SATINU: quality score 85/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - A3gpac3Zg2ZSS2Qo1vWNQJZXJgp6HvArpsRYix1U79VD
- MEME: quality score 85/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - RfysbyKWDKwf87G1w3NHBxVKtikLE6PMm3WqLnAXrvc
- MINT: quality score 77.73/100. Why not bought yet: quality score 77.73/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - C49Rp3MkermQ8FY48585iXcihFPiD7USgErgeXYxiBce
- ARC: quality score 76.2/100. Why not bought yet: quality score 76.2/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - ABoSmXXCSxH7T48hVYP37Ua7eDCCFo6zELVnz38Phwum
- Roth: quality score 75.99/100. Why not bought yet: quality score 75.99/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - GR9EcZhGpBoxis5qP8Dz8fvfB5HgeXefWS113P8XMdep
- Next: quality score 73.99/100. Why not bought yet: quality score 73.99/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 8SZPzjgp9xBGwecMmwLDNzkPWfR981ysPagA5eh8pump
- hoss: quality score 72.42/100. Why not bought yet: quality score 72.42/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - CeHfSLwSe612UybHXpsV919awoajW2BbVBZVdMZ4fAPq
- FISHBILL: quality score 71.12/100. Why not bought yet: quality score 71.12/100 (a buy needs 80+ and at least 85% of the data visible; it can see 96%) - 9e3mYNHGRyAkY32n5zN4DEHGHnKMGeRnYWkodo9opump
- HOSS: quality score 69.94/100. Why not bought yet: quality score 69.94/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 2B55JkSGoY3zabVDwmZ8aUL5YfgPrjYKQe1GyH7rLewV

## What happened this run (run number 459)
- New coins found: 38
- HOLDING PumpFrog: keeping it: +5.41% since the buy, quality score 89.72/100
- WATCHING HOSS: quality score 69.94/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING Next: quality score 73.99/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+76.84
- WATCHING hoss: quality score 72.42/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING MINT: quality score 77.73/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+28.82
- WATCHING ARC: quality score 76.2/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+23.51%
- WATCHING Roth: quality score 75.99/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+29.12
- WATCHING SATINU: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING FISHBILL: quality score 71.12/100 (a buy needs 80+ and at least 85% of the data visible; it can see 96%)
- WATCHING MEME: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- SKIPPED FOR NOW NOAF: too little trading in the last hour (volume): $4.53, the bot needs at least $2,000
- SKIPPED FOR NOW $BTCBULL: too little trading in the last hour (volume): $309.10, the bot needs at least $2,000
- SKIPPED FOR NOW UP: too little trading in the last hour (volume): $1,110, the bot needs at least $2,000
- SKIPPED FOR NOW UP: too little trading in the last hour (volume): $334.96, the bot needs at least $2,000
- SKIPPED FOR NOW LAURA: quality score 59.74/100 is below the 65 needed to be watched
- SKIPPED FOR NOW DOF: too few different buyers in the last hour: 15, the bot needs at least 20
- REJECTED FOR GOOD SATINU: money in the pool (liquidity) is down 38% from its recent high
- REJECTED FOR GOOD Miracle: money in the pool (liquidity) is down 100% from its recent high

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
