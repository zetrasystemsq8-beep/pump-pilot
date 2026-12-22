# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-22 04:50 UTC. The bot has run 4804 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.5166. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$253.95**. You started with $1.00, so that is +25294.75%.
- The bot is holding **3 coins** right now (see "Coins held" below).
- 95 trades finished so far: **16 won, 79 lost**. Profit or loss locked in: $252.95.
- This run found **34 new coins** and made 17 decisions: 0 bought, 0 sold, 1 could not be sold (nobody will buy them), 6 on the watch list, 8 said no.
- The most common reasons for saying no: too little trading (volume) (6); too few buyers (1); money drained out of the pool (liquidity) (1).
- **3 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 92 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $253.95 (+25294.75%)
- Cash: $253.93. The bot may spend $127.26 of it; $126.66 is kept back as a safety reserve.
- Coins held: 3. Coins sold completely: 95.
- Books check: start $1.00 plus locked-in result $252.95 should equal cash $253.93 plus $0.0236 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0294 at today's prices, about $0.0186 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $252.95
- Profit or loss only on paper (coins not sold yet): -$0.0051. This is not real profit until the coin is sold.
- Costs paid so far: $13.69 (platform fees $3.23, network fees $0.0515, price slippage $10.41)
- Trades won / lost: 16 / 79 (17% won)
- Average result per finished trade: +23011.02%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 69
- Best coin: READTWEET +503.03% (sold)
- Worst coin: FatBird -100.00% (written off, could not be sold)

## Scorecard: is the strategy any good?
**Too early to judge: 92 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$1.40 over 92 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.4815. Those extra fees alone cost $0.9230, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.02 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0326. Average losing trade: -$0.0158
- Expectancy (average result per trade): -$0.0153 (-150.01% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -162.32%
- Per-trade Sharpe-like ratio: -2.49
- Biggest fall in value from finished trades: 140.5%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (92 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3384, win rate 0%
  - no-chase-v1: 70 trades, net -$1.07, win rate 1%

## Finished trades (newest first)
- 62 of 95 finished trades lost almost everything (the coin crashed or its pool was emptied).
- Pilly: bought with a quality score of 96.25/100 and $74,717 in the pool, held 10 minutes. Result -9.00% (-$0.0012). Highest price reached: +0.00% against the buy price. How it ended: money in the pool (liquidity) fell 100%, so the bot is getting out
- CCM: bought with a quality score of 96.25/100 and $110,656 in the pool, held 7.6 hours. Result -30.27% (-$0.0031). Highest price reached: +133.90% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- FatBird: bought with a quality score of 84.25/100 and $173,608 in the pool, held 8.7 hours. Result -100.00% (-$0.0078). Highest price reached: +43.84% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- MIRIN: bought with a quality score of 87.68/100 and $28,246 in the pool, held 6.9 hours. Result -32.74% (-$0.0027). Highest price reached: +105.84% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- YOK: bought with a quality score of 87.97/100 and $28,079 in the pool, held 6.3 hours. Result -100.00% (-$0.0081). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Timothée: bought with a quality score of 96.25/100 and $74,004 in the pool, held 6.3 hours. Result -100.00% (-$0.0113). Highest price reached: +3.34% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- USFF: bought with a quality score of 95.68/100 and $73,044 in the pool, held 6.8 hours. Result -100.00% (-$0.0119). Highest price reached: +16.74% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Cheese: bought with a quality score of 97.12/100 and $55,125 in the pool, held 8.5 hours. Result -1.23% (-$0.0002). Highest price reached: +49.53% against the buy price. How it ended: trailing stop: the price fell 25.8% from its highest point since the buy
- Quant: bought with a quality score of 90.25/100 and $77,551 in the pool, held 6.3 hours. Result -100.00% (-$0.0099). Highest price reached: +8.66% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- FRANKIE: bought with a quality score of 96.25/100 and $100,216 in the pool, held 7.3 hours. Result -32.17% (-$0.0041). Highest price reached: +149.97% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- BETKOIN: bought with a quality score of 96.22/100 and $72,739 in the pool, held 6.7 hours. Result -100.00% (-$0.0123). Highest price reached: +8.06% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SATOSHI: bought with a quality score of 87.23/100 and $31,596 in the pool, held 6.3 hours. Result -100.00% (-$0.0102). Highest price reached: +34.01% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SCLAUDE: bought with a quality score of 86.99/100 and $35,983 in the pool, held 50 minutes. Result +20.54% ($0.0022). Highest price reached: +89.96% against the buy price. How it ended: trailing stop: the price fell 37.1% from its highest point since the buy
- MISANTHROPIC: bought with a quality score of 100/100 and $70,606 in the pool, held 25 minutes. Result -28.75% (-$0.0042). Highest price reached: +4.90% against the buy price. How it ended: stop-loss: the price fell 26.5% below the buy price
- INSTAR: bought with a quality score of 96.25/100 and $78,206 in the pool, held 6.9 hours. Result -100.00% (-$0.0113). Highest price reached: +333.28% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $1.03, leaving $251.92 locked in.
- Each coin also needs a refundable deposit of about $0.1184 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- CATEXE: price +82.41% since the buy, spent $0.0056, paper profit or loss -$0.0056, quality score 33.85/100 (selling is being retried) - HJWR8AxSWLhUaG8vK9a4fnofi8mudpeXia4UbPV4DGGi
- Pilly: price +55.00% since the buy, spent $0.0054, paper profit or loss $0.0019, quality score 91.19/100 - 5b5prUum7FHfEhbsAkv2Y5SLxNu8xsg9p6PNhJ2kpump
- 善绵绵: price +0.00% since the buy, spent $0.0126, paper profit or loss -$0.0014, quality score 84.25/100 - 12Lk5fwJrvbr3fYAdJnHn7V6QMEvmwskow4zZjBhot7K

## Watch list
6 coins on the watch list (passed the first checks, waiting for a good moment to buy). 12 more are still being checked.
- SPEPE: quality score 90.7/100. Why not bought yet: price already rose a lot in the last hour (+146.41%), so it is probably too late - FPpTrybCrC6qLcq7B3qSux4AngfUrYFrnBKpY4Lbjjp9
- 圣诞奶龙: quality score 90.54/100. Why not bought yet: price is spiking (+17.86% in 5 minutes), and the bot does not chase sudden jumps - GeZ7BB4MkfRKphCViDHnZxTMwMtE37eahhWpChT7kKt3
- Kibo: quality score 85.52/100. Why not bought yet: price already rose a lot in the last hour (+65.50%), so it is probably too late - F7XhiYAx83y566UjadXVAvKi8jFV2FDv45NkSHf4ZQCH
- CAT: quality score 76.81/100. Why not bought yet: quality score 76.81/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - J9G46Vpnrg6Qr4aSNXXCWXkWz4EytAFasJDBEYyeqBcj
- Buffett: quality score 72.62/100. Why not bought yet: quality score 72.62/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - F7a8Kfdije1k4WAVn589wW8AEvyCLgMNnchDUYN9qeDr
- VAR: quality score 69.69/100. Why not bought yet: quality score 69.69/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 9V6eCSk8SY51aAkNMfkbPD7sYfhuAChjJ7LW5qJPpump

## What happened this run (run number 4804)
- New coins found: 34
- COULD NOT SELL (practice) CATEXE: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- HOLDING Pilly: keeping it: +55.00% since the buy, quality score 91.19/100
- HOLDING 善绵绵: keeping it: +0.00% since the buy, quality score 84.25/100
- WATCHING Buffett: quality score 72.62/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is falling right now (-7.77% in the last 5 minutes); price is already 60% above its lowest recent level, so the bot does not chase it
- WATCHING Kibo: price already rose a lot in the last hour (+65.50%), so it is probably too late; price is already 264% above its lowest recent level, so the bot does not chase it
- WATCHING SPEPE: price already rose a lot in the last hour (+146.41%), so it is probably too late; price is already 96% above its lowest recent level, so the bot does not chase it
- WATCHING CAT: quality score 76.81/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is spiking (+13.26% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+253.24%), so it is probably too late;
- WATCHING VAR: quality score 69.69/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING 圣诞奶龙: price is spiking (+17.86% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+94.30%), so it is probably too late; price is already 91% above its lowest recent level, so the bot does not chase it
- SKIPPED FOR NOW P27: too few different buyers in the last hour: 10, the bot needs at least 20
- SKIPPED FOR NOW FORGE: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW BRNDVKN: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW MACAR: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW $FLOTT: too little trading in the last hour (volume): $92.15, the bot needs at least $2,000
- SKIPPED FOR NOW chan: too little trading in the last hour (volume): $536.94, the bot needs at least $2,000
- SKIPPED FOR NOW ACS: too little trading in the last hour (volume): $506.71, the bot needs at least $2,000
- REJECTED FOR GOOD SOLC: money in the pool (liquidity) is down 100% from its recent high

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for CATEXE: 47 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for 善绵绵: 11,098 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support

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
