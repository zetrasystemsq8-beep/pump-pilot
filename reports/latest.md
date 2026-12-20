# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-20 12:50 UTC. The bot has run 4316 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.6021. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$254.03**. You started with $1.00, so that is +25303.29%.
- The bot is holding **5 coins** right now (see "Coins held" below).
- 76 trades finished so far: **13 won, 63 lost**. Profit or loss locked in: $253.07.
- This run found **24 new coins** and made 20 decisions: 0 bought, 0 sold, 4 could not be sold (nobody will buy them), 9 on the watch list, 6 said no.
- The most common reasons for saying no: too little trading (volume) (5); money drained out of the pool (liquidity) (1).
- **5 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 73 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $254.03 (+25303.29%)
- Cash: $254.02. The bot may spend $127.36 of it; $126.66 is kept back as a safety reserve.
- Coins held: 5. Coins sold completely: 76.
- Books check: start $1.00 plus locked-in result $253.07 should equal cash $254.02 plus $0.0458 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0934 at today's prices, about $0.0130 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $253.07
- Profit or loss only on paper (coins not sold yet): -$0.0328. This is not real profit until the coin is sold.
- Costs paid so far: $13.68 (platform fees $3.22, network fees $0.0427, price slippage $10.41)
- Trades won / lost: 13 / 63 (17% won)
- Average result per finished trade: +28777.65%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 55
- Best coin: READTWEET +503.03% (sold)
- Worst coin: INSTAR -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 73 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$1.13 over 73 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.3682. Those extra fees alone cost $0.7646, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.03 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0323. Average losing trade: -$0.0162
- Expectancy (average result per trade): -$0.0155 (-154.43% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -169.66%
- Per-trade Sharpe-like ratio: -2.33
- Biggest fall in value from finished trades: 113.3%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (73 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3460, win rate 0%
  - no-chase-v1: 51 trades, net -$0.7868, win rate 2%

## Finished trades (newest first)
- 48 of 76 finished trades lost almost everything (the coin crashed or its pool was emptied).
- INSTAR: bought with a quality score of 90.25/100 and $86,189 in the pool, held 6.9 hours. Result -100.00% (-$0.0104). Highest price reached: +36.07% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- USPR: bought with a quality score of 96.51/100 and $101,807 in the pool, held 6.7 hours. Result -100.00% (-$0.0127). Highest price reached: +35.14% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SCHRO: bought with a quality score of 96.25/100 and $74,836 in the pool, held 7.0 hours. Result -100.00% (-$0.0129). Highest price reached: +37.02% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- CIF: bought with a quality score of 89.96/100 and $33,245 in the pool, held 6.8 hours. Result -22.15% (-$0.0025). Highest price reached: +137.81% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SuperGeorg: bought with a quality score of 89.31/100 and $140,910 in the pool, held 8.6 hours. Result -35.00% (-$0.0036). Highest price reached: +62.78% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- LIPLIGHT: bought with a quality score of 91.38/100 and $30,825 in the pool, held 7.2 hours. Result -100.00% (-$0.0110). Highest price reached: +421.64% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- three: bought with a quality score of 89.13/100 and $77,052 in the pool, held 6.2 hours. Result -100.00% (-$0.0105). Highest price reached: +3.33% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- WAJ: bought with a quality score of 95.74/100 and $39,270 in the pool, held 6.3 hours. Result -100.00% (-$0.0128). Highest price reached: +496.56% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- TRD: bought with a quality score of 89.52/100 and $73,856 in the pool, held 7.1 hours. Result -100.00% (-$0.0111). Highest price reached: +25.69% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- tip: bought with a quality score of 83.67/100 and $39,322 in the pool, held 10 minutes. Result -37.75% (-$0.0036). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 27.2% below the buy price
- Friday: bought with a quality score of 100/100 and $119,468 in the pool, held 6.9 hours. Result -32.99% (-$0.0044). Highest price reached: +64.15% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- AGE: bought with a quality score of 99.34/100 and $122,545 in the pool, held 7.1 hours. Result -100.00% (-$0.0132). Highest price reached: +27.62% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SECRETWAR: bought with a quality score of 100/100 and $104,779 in the pool, held 7.5 hours. Result -32.60% (-$0.0043). Highest price reached: +118.39% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- CatFi: bought with a quality score of 89.3/100 and $25,269 in the pool, held 6.6 hours. Result -100.00% (-$0.0095). Highest price reached: +31.75% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- LENS: bought with a quality score of 90.25/100 and $123,838 in the pool, held 9.1 hours. Result -34.26% (-$0.0037). Highest price reached: +64.10% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.8549, leaving $252.21 locked in.
- Each coin also needs a refundable deposit of about $0.1218 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- RENTR: price +20.84% since the buy, spent $0.0123, paper profit or loss -$0.0123, quality score 22.6/100 (selling is being retried) - NMKUdouurchggZ2BvjSMQR9Euw6bFVgv19xGkxKpi1L
- ABF: price +16.30% since the buy, spent $0.0103, paper profit or loss -$0.0103, quality score 34.49/100 (selling is being retried) - 4VxtXB68ewEWUj4N7wbMFU6UdkHx7vxAM3qpYB679JHp
- LOLCOIN: price +334.65% since the buy, spent $0.0020, paper profit or loss -$0.0020, quality score 26.35/100 (selling is being retried) - 5t9RKRC3mHtkMENX8sfHaWyfjuxVwTzjFjknSPtNrhug
- CHRISTMAS: price +47.58% since the buy, spent $0.0099, paper profit or loss $0.0032, quality score 68.78/100 - 5GCfUXTCJGqaF6CJFcavQ4on1SFAnT9DJ6qibSx3waDT
- INSTAR: price +333.28% since the buy, spent $0.0113, paper profit or loss -$0.0113, quality score 30.1/100 (selling is being retried) - 78WZwipUkawTSPK2ma3M6iduZo5RhwqRP2fCwCR9p6i

## Watch list
9 coins on the watch list (passed the first checks, waiting for a good moment to buy). 10 more are still being checked.
- HUG: quality score 94.2/100. Why not bought yet: price already rose a lot in the last hour (+73.92%), so it is probably too late - 2K4wBVRizEGL19w8FUSq6aVUaUTnMuhGb7xAzF8oAYzc
- Tesla 1000: quality score 91.73/100. Why not bought yet: price already rose a lot in the last hour (+240.85%), so it is probably too late - 9eyG7xD5JNFN8yYesVcs2HFq3277s6h17Vb5hp6vBAXN
- Pois: quality score 90.82/100. Why not bought yet: price already rose a lot in the last hour (+277.03%), so it is probably too late - F5kpMTbC8zgxMFS2p6QQubxeWtfLJ2tPx4tF1McAmDAh
- Xmas Bear: quality score 88/100. Why not bought yet: price is spiking (+20.70% in 5 minutes), and the bot does not chase sudden jumps - 8sHgnMpNDtt7G4zdMQprwQtsn5YpHsn6groSiDA9Xzse
- RENTR: quality score 82.7/100. Why not bought yet: price is spiking (+26.05% in 5 minutes), and the bot does not chase sudden jumps - VvnT7r68Xng3DimYcPMV8xEH6KureeN87bedZDSQfe9
- SO: quality score 74.6/100. Why not bought yet: quality score 74.6/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - DZoeLbkdVGJduBQCT11b3wgXmBvLMyXUz2NvFXrM2TdQ
- CHRISTMAS: quality score 73.98/100. Why not bought yet: quality score 73.98/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - QUhkwkcVcsVVoGgoJVFsQ3hpvX3MrdPgqau9qz9yLxs
- INSTAR: quality score 72.11/100. Why not bought yet: quality score 72.11/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - DjjYmm88o6QmxMM5bD4y5XRTvMTh296mUQNGiPisugr6
- e/opt: quality score 67.03/100. Why not bought yet: quality score 67.03/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 2XzH6iSGKF6FCY4MVxtHg5k6pMTuCFGrJVH3m7GrH8Gy

## What happened this run (run number 4316)
- New coins found: 24
- COULD NOT SELL (practice) RENTR: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) ABF: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) LOLCOIN: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) INSTAR: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- HOLDING CHRISTMAS: keeping it: +47.58% since the buy, quality score 68.78/100
- WATCHING HUG: price already rose a lot in the last hour (+73.92%), so it is probably too late; price is already 243% above its lowest recent level, so the bot does not chase it
- WATCHING CHRISTMAS: quality score 73.98/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is already 83% above its lowest recent level, so the bot does not chase it
- WATCHING SO: quality score 74.6/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is falling right now (-48.14% in the last 5 minutes); price already rose a lot in the last hour (+241.99%), so it is probably too late; price is already 162% 
- WATCHING Pois: price already rose a lot in the last hour (+277.03%), so it is probably too late; price is already 250% above its lowest recent level, so the bot does not chase it
- WATCHING Tesla 1000: price already rose a lot in the last hour (+240.85%), so it is probably too late; price is already 193% above its lowest recent level, so the bot does not chase it
- WATCHING Xmas Bear: price is spiking (+20.70% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+382.84%), so it is probably too late; price is already 374% above its lowest recent level, so the bot does not chase it
- WATCHING RENTR: price is spiking (+26.05% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+652.27%), so it is probably too late; price is already 505% above its lowest recent level, so the bot does not chase it
- WATCHING INSTAR: quality score 72.11/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+37.93
- WATCHING e/opt: quality score 67.03/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+20.29
- SKIPPED FOR NOW BB: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW NIGGA: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW Frfrstcs: too little trading in the last hour (volume): $147.33, the bot needs at least $2,000
- SKIPPED FOR NOW DOG79: too little trading in the last hour (volume): $155.80, the bot needs at least $2,000
- SKIPPED FOR NOW TEAPOTAA: too little trading in the last hour (volume): $242.96, the bot needs at least $2,000
- REJECTED FOR GOOD INSTAR: money in the pool (liquidity) is down 100% from its recent high

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for RENTR: 9,114 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for ABF: 7,525 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for LOLCOIN: 9,571 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for CHRISTMAS: 71 times the price one check earlier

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
