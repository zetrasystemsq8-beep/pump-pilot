# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-15 05:45 UTC. The bot has run 2775 times so far.

## In plain words
- Your pretend money is **$254.30**. You started with $1.00, so that is +25330.11%.
- The bot is holding **2 coins** right now (see "Coins held" below).
- 39 trades finished so far: **11 won, 28 lost**. Profit or loss locked in: $253.32.
- This run found **36 new coins** and made 17 decisions: 0 bought, 0 sold, 2 could not be sold (nobody will buy them), 9 on the watch list, 6 said no.
- The most common reasons for saying no: too little trading (volume) (5); quality score too low (1).
- **1 problem reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 39 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $254.30 (+25330.11%)
- Cash: $254.30. The bot may spend $127.64 of it; $126.66 is kept back as a safety reserve.
- Coins held: 2. Coins sold completely: 39.
- Books check: start $1.00 plus locked-in result $253.32 should equal cash $254.30 plus $0.0233 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0130 at today's prices, about $0.0000 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $253.32
- Profit or loss only on paper (coins not sold yet): -$0.0233. This is not real profit until the coin is sold.
- Costs paid so far: $13.64 (platform fees $3.22, network fees $0.0262, price slippage $10.40)
- Trades won / lost: 11 / 28 (28% won)
- Average result per finished trade: +46558.27%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 16
- Best coin: G20 +980920.56% (sold)
- Worst coin: SKYNET -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 39 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: $211.90 over 39 finished trades
- The same trades before the extra fees a real wallet would pay: $212.36. Those extra fees alone cost $0.4630, which is why trades this small could never work with real money.
- Win rate: 5% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 380.63 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $106.23. Average losing trade: -$0.0151
- Expectancy (average result per trade): $5.43 (+46432.46% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -17498.87%
- Per-trade Sharpe-like ratio: 0.23
- Biggest fall in value from finished trades: 52.7%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (39 of the 100 needed)
  - passed: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - passed: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3252, win rate 0%
  - no-chase-v1: 17 trades, net $212.23, win rate 12%

## Finished trades (newest first)
- 14 of 39 finished trades lost almost everything (the coin crashed or its pool was emptied).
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
- BCAT: bought with a quality score of 80.17/100 and $45,007 in the pool, held 3.5 hours. Result +79.45% ($0.0069). Highest price reached: +265.82% against the buy price. How it ended: trailing stop: the price fell 26.2% from its highest point since the buy
- xQc: bought with a quality score of 85.49/100 and $28,847 in the pool, held 65 minutes. Result -63.98% (-$0.0060). Highest price reached: +14.19% against the buy price. The pool was emptied. How it ended: stop-loss: the price fell 98.7% below the buy price; remaining value below the network fee
- NBR: bought with a quality score of 85.6/100 and $88,672 in the pool, held 24.0 hours. Result +32.64% ($0.0034). Highest price reached: +55.40% against the buy price. How it ended: held for the maximum time allowed
- BEATCAT: bought with a quality score of 86.54/100 and $62,904 in the pool, held 4.0 hours. Result +3.00% ($0.0003). Highest price reached: +94.56% against the buy price. How it ended: trailing stop: the price fell 61.4% from its highest point since the buy

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.5235, leaving $252.80 locked in.
- Each coin also needs a refundable deposit of about $0.1124 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- WEIGHTS: price -18.27% since the buy, spent $0.0110, paper profit or loss -$0.0110, quality score 29.91/100 (selling is being retried) - Peem9hadExVGxLV3y7t2wsn5VK99mCKu5Kqg1fu2gxu
- SKYNET: price -59.97% since the buy, spent $0.0123, paper profit or loss -$0.0123, quality score 33.85/100 (selling is being retried) - 13vH16cMRE6sQ3vVpAUB8CJNi45YRDit29MKLPgxb3fK

## Watch list
9 coins on the watch list (passed the first checks, waiting for a good moment to buy). 11 more are still being checked.
- SKYNET: quality score 80/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - DCUC8RfAjdj1VGo6uv1kiJn1XtozvQ6yP91q8okasTgu
- IQ Cat: quality score 79.87/100. Why not bought yet: quality score 79.87/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - HP1PEcdcyz845qUwgCAW5kjNzTFWWZeKY3fN4T87zZpx
- HAMX: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - LjRTcrdvsPqaxWLRYcrktWDEFrJQb9rpmuhE6UJnDE1
- BEAT: quality score 76.04/100. Why not bought yet: quality score 76.04/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 83EAnzqx9NqsEyxCDBxcgsgZnCpqU7Emswxt6SsgYvt3
- Ben: quality score 74.27/100. Why not bought yet: quality score 74.27/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - AVWfVugDVyDsJ39AKEpMwJonk7Mmcv8zA4Y6UoZcfaYM
- LUCI: quality score 69.16/100. Why not bought yet: quality score 69.16/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 71hDUXqw7LuwmLUkuEJ16Vf5HMP54tr96S9zyHTZtpjM
- assface: quality score 67/100. Why not bought yet: quality score 67/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 4bdx3qVUFaekeqL8mQodoWxgNaVcKezUXAN6bN1aymFc
- BAIL: quality score 65.61/100. Why not bought yet: quality score 65.61/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 9y4TcHQyHfenAW2DTuH9ijLyCbd22jMFvakQC4V5w6r5
- VEST: quality score 65.06/100. Why not bought yet: quality score 65.06/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 78pwnDxGJTMevYwDjV5SpxA4qxFJX68JKUe4XkFF31w

## What happened this run (run number 2775)
- New coins found: 36
- COULD NOT SELL (practice) WEIGHTS: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) SKYNET: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- WATCHING BAIL: quality score 65.61/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is falling right n
- WATCHING assface: quality score 67/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+66.73% i
- WATCHING SKYNET: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot in the last hour (+122.18%), so it is probably too late; price is already 125% above its lowest
- WATCHING Ben: quality score 74.27/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING HAMX: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING IQ Cat: quality score 79.87/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+13.49
- WATCHING VEST: quality score 65.06/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+18.92
- WATCHING BEAT: quality score 76.04/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING LUCI: quality score 69.16/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+33.82
- SKIPPED FOR NOW BEAT: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW GTFS: too little trading in the last hour (volume): $19.36, the bot needs at least $2,000
- SKIPPED FOR NOW CHAROC: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW UOX: too little trading in the last hour (volume): $16.94, the bot needs at least $2,000
- SKIPPED FOR NOW USOV: too little trading in the last hour (volume): $41.54, the bot needs at least $2,000
- SKIPPED FOR NOW Credibly: quality score 54.41/100 is below the 65 needed to be watched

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
