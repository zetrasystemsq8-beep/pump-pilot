# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-08 05:15 UTC. The bot has run 742 times so far.

## In plain words
- Your pretend money is **$0.9628**. You started with $1.00, so that is -3.72%.
- The bot is holding **3 coins** right now (see "Coins held" below).
- 10 trades finished so far: **2 won, 8 lost**. Profit or loss locked in: -$0.0291.
- This run found **22 new coins** and made 18 decisions: 0 bought, 0 sold, 2 could not be sold (nobody will buy them), 9 on the watch list, 6 said no.
- The most common reasons for saying no: too little trading (volume) (4); money drained out of the pool (liquidity) (1); quality score too low (1).
- **1 problem reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 10 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $0.9628 (-3.72%)
- Cash: $0.9541. The bot may spend $0.4541 of it; $0.5000 is kept back as a safety reserve.
- Coins held: 3. Coins sold completely: 10.
- Books check: start $1.00 plus locked-in result -$0.0291 should equal cash $0.9541 plus $0.0168 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0187 at today's prices, about $0.0087 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): -$0.0291
- Profit or loss only on paper (coins not sold yet): -$0.0081. This is not real profit until the coin is sold.
- Costs paid so far: $0.0144 (platform fees $0.0024, network fees $0.0082, price slippage $0.0038)
- Trades won / lost: 2 / 8 (20% won)
- Average result per finished trade: -37.87%
- Biggest fall from the highest value: 3.83%
- Trades that failed to go through: 4
- Best coin: Blip +21.63% (still held, not locked in)
- Worst coin: A=NUS -100.00% (sold)

## Scorecard: is the strategy any good?
**Too early to judge: 10 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$0.1600 over 10 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.0344. Those extra fees alone cost $0.1257, which is why trades this small could never work with real money.
- Win rate: 0%
- Profit factor: 0.00 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: not enough data yet. Average losing trade: -$0.0160
- Expectancy (average result per trade): -$0.0160 (-177.73% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -188.18%
- Per-trade Sharpe-like ratio: -10.54
- Biggest fall in value from finished trades: 16.0%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (10 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - passed: losses stay small (the biggest fall stays under 20%)

## Finished trades (newest first)
- 3 of 10 finished trades lost almost everything (the coin crashed or its pool was emptied).
- PJ.2.1: bought with a quality score of 80.85/100 and $19,278 in the pool, held 15 minutes. Result -41.69% (-$0.0032). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 31.4% below the buy price
- PumpFrog: bought with a quality score of 85.77/100 and $78,021 in the pool, held 12.9 hours. Result +15.15% ($0.0015). Highest price reached: +59.47% against the buy price. How it ended: trailing stop: the price fell 30.8% from its highest point since the buy
- FISHBILL: bought with a quality score of 81.29/100 and $18,461 in the pool, held 30 minutes. Result -44.14% (-$0.0035). Highest price reached: +39.99% against the buy price. How it ended: stop-loss: the price fell 33.3% below the buy price
- Next: bought with a quality score of 88.14/100 and $33,162 in the pool, held 10 minutes. Result -58.19% (-$0.0057). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 50.9% below the buy price
- クマ: bought with a quality score of 86.35/100 and $54,081 in the pool, held 8.3 hours. Result -35.36% (-$0.0033). Highest price reached: +60.56% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- WBTC: bought with a quality score of 90.05/100 and $42,729 in the pool, held 70 minutes. Result -36.51% (-$0.0038). Highest price reached: +24.26% against the buy price. How it ended: stop-loss: the price fell 26.6% below the buy price
- Buffett: bought with a quality score of 80.86/100 and $37,185 in the pool, held 8.4 hours. Result +19.61% ($0.0016). Highest price reached: +157.22% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Datacat: bought with a quality score of 84.54/100 and $44,726 in the pool, held 10 minutes. Result -42.97% (-$0.0039). Highest price reached: +9.19% against the buy price. How it ended: stop-loss at -33.52%
- Pinu: bought with a quality score of 88.5/100 and $32,716 in the pool, held 20 minutes. Result -54.63% (-$0.0056). Highest price reached: +0.00% against the buy price. How it ended: stop-loss at -46.46%
- A=NUS: bought with a quality score of 81.89/100 and $33,142 in the pool, held 15 minutes. Result -100.00% (-$0.0086). Highest price reached: +26.74% against the buy price. How it ended: stop-loss at -98.80%; remaining value below the network fee

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.1633, leaving -$0.1924 locked in.
- Each coin also needs a refundable deposit of about $0.1220 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $0.0000. Protected reserve: $0.0000. Running costs: $0.0000.

## Coins held right now
- MEMESTONK: price +67.41% since the buy, spent $0.0049, paper profit or loss -$0.0049, quality score 29.24/100 (selling is being retried) - 5VxRWyEeq3ieB5SyJZpyVPATMVcYy6pU6tk8HQU9AmoU
- Blip: price -13.13% since the buy, spent $0.0020, paper profit or loss -$0.0020, quality score 20.75/100 (selling is being retried) - 2X3ySHSyeCFNmcTQw5HJ9eX567V515n2UirKJPbPomdt
- PCB: price +0.69% since the buy, spent $0.0099, paper profit or loss -$0.0012, quality score 63.4/100 - ALTrUMCwTn8WggDKRxRaAaJu9sqpYeWEKh8Qrw2pump

## Watch list
9 coins on the watch list (passed the first checks, waiting for a good moment to buy). 10 more are still being checked.
- Jacksam: quality score 82.08/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - pPgd8mtvjFCHGMBUytUhNY37TBKKWY3gAeuUeLK2cs5
- FYRO: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 27bqLJr3yCzcSSkdYwvhvuSfEmRk61AnvLgPXLwtfxHN
- FYRO: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 8S6j1tU3eJ9B4hmNch9vCspYpNCM1wyAso6cp8gKcrcJ
- Xmas Cat: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - Ep1GfWAffpp6neKZPAwKqhCWeKpLLCKwG42DmiqtZi5Q
- ACR: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - MhiixgEL2sgi5j4FodPFGX7RFUwkA1vog8kmzojAHC2
- UBF: quality score 78.53/100. Why not bought yet: quality score 78.53/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 74unPKavKm361VJZSeKwFCJWtyxAFVu46UU1JUHr8fBf
- Animates: quality score 72.83/100. Why not bought yet: quality score 72.83/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 2axcbHFe5pH5dpm3PVLcGnEbHExrspAYKGUNeLqHEk1F
- 默: quality score 69/100. Why not bought yet: quality score 69/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - Z6VhwjLgUCyVrmw2jYZLqmE3zKCDSEKupgWsJNEQ5qo
- Shibe: quality score 67/100. Why not bought yet: quality score 67/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 3pDE3UgZZ1GUDGtvZzRhRXDJpqczDDicrzejDkEcUX6c

## What happened this run (run number 742)
- New coins found: 22
- COULD NOT SELL (practice) MEMESTONK: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) Blip: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- HOLDING PCB: keeping it: +0.69% since the buy, quality score 63.4/100
- WATCHING FYRO: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING FYRO: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING Xmas Cat: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot in
- WATCHING ACR: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING Animates: quality score 72.83/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING Jacksam: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING Shibe: quality score 67/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+92.90% i
- WATCHING UBF: quality score 78.53/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING 默: quality score 69/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- SKIPPED FOR NOW NORMAL: too little trading in the last hour (volume): $0.0283, the bot needs at least $2,000
- SKIPPED FOR NOW GT$$$$$AA: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW holybear: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW GT$$$$$AA: too little trading in the last hour (volume): $1,469, the bot needs at least $2,000
- SKIPPED FOR NOW Buffett: quality score 52.69/100 is below the 65 needed to be watched
- REJECTED FOR GOOD SANTAHAT: money in the pool (liquidity) is down 100% from its recent high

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
