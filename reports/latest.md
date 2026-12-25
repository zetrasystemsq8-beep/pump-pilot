# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-25 09:40 UTC. The bot has run 5739 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.2620. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$253.69**. You started with $1.00, so that is +25269.29%.
- The bot is holding **2 coins** right now (see "Coins held" below).
- 131 trades finished so far: **18 won, 113 lost**. Profit or loss locked in: $252.71.
- This run found **30 new coins** and made 18 decisions: 0 bought, 0 sold, 2 could not be sold (nobody will buy them), 9 on the watch list, 7 said no.
- The most common reasons for saying no: too little trading (volume) (5); too few buyers (1); a few wallets own too much (1).
- **3 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $253.69 (+25269.29%)
- Cash: $253.69. The bot may spend $127.03 of it; $126.66 is kept back as a safety reserve.
- Coins held: 2. Coins sold completely: 131.
- Books check: start $1.00 plus locked-in result $252.71 should equal cash $253.69 plus $0.0156 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0176 at today's prices, about $0.0000 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $252.71
- Profit or loss only on paper (coins not sold yet): -$0.0156. This is not real profit until the coin is sold.
- Costs paid so far: $13.73 (platform fees $3.23, network fees $0.0688, price slippage $10.42)
- Trades won / lost: 18 / 113 (14% won)
- Average result per finished trade: +16671.58%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 101
- Best coin: READTWEET +503.03% (sold)
- Worst coin: DOF -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**
- Net result after realistic costs: -$2.06 over 128 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.7227. Those extra fees alone cost $1.34, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.02 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0318. Average losing trade: -$0.0165
- Expectancy (average result per trade): -$0.0161 (-153.46% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -162.54%
- Per-trade Sharpe-like ratio: -2.93
- Biggest fall in value from finished trades: 206.4%
- Checks that must all pass before the strategy counts as proven:
  - passed: enough finished trades (128 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3565, win rate 0%
  - no-chase-v1: 106 trades, net -$1.71, win rate 1%

## Finished trades (newest first)
- 89 of 131 finished trades lost almost everything (the coin crashed or its pool was emptied).
- ZECT: bought with a quality score of 88.86/100 and $35,543 in the pool, held 8.0 hours. Result -12.27% (-$0.0012). Highest price reached: +0.00% against the buy price. How it ended: serious warning sign: 10 wallets hold 100.0% of all coins (limit 45%)
- KM: bought with a quality score of 96.25/100 and $72,644 in the pool, held 6.9 hours. Result -100.00% (-$0.0110). Highest price reached: +22.37% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- OLANO: bought with a quality score of 96.25/100 and $148,569 in the pool, held 6.1 hours. Result -100.00% (-$0.0113). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- FSTC: bought with a quality score of 84.25/100 and $178,366 in the pool, held 6.6 hours. Result -100.00% (-$0.0087). Highest price reached: +8.23% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- USOV: bought with a quality score of 96.86/100 and $185,088 in the pool, held 10.1 hours. Result -100.00% (-$0.0137). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- FCR: bought with a quality score of 85.97/100 and $108,351 in the pool, held 3.3 hours. Result -11.92% (-$0.0012). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: money in the pool (liquidity) fell 99%, so the bot is getting out
- SI: bought with a quality score of 86.77/100 and $57,580 in the pool, held 1.8 hours. Result -9.52% (-$0.0009). Highest price reached: +40.99% against the buy price. How it ended: trailing stop: the price fell 27.0% from its highest point since the buy
- cabals: bought with a quality score of 85.53/100 and $25,364 in the pool, held 6.8 hours. Result -24.61% (-$0.0023). Highest price reached: +70.84% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- DMR: bought with a quality score of 94.89/100 and $41,943 in the pool, held 6.8 hours. Result -30.79% (-$0.0036). Highest price reached: +57.01% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Clint: bought with a quality score of 96.25/100 and $116,217 in the pool, held 7.0 hours. Result -28.54% (-$0.0034). Highest price reached: +91.16% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- GOAT: bought with a quality score of 90.25/100 and $68,405 in the pool, held 6.3 hours. Result -100.00% (-$0.0102). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- CHRISTMAS: bought with a quality score of 83.49/100 and $96,219 in the pool, held 8.5 hours. Result -34.55% (-$0.0032). Highest price reached: +61.08% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Wifmas: bought with a quality score of 94.8/100 and $192,066 in the pool, held 5.0 hours. Result +64.35% ($0.0073). Highest price reached: +118.16% against the buy price. How it ended: money in the pool (liquidity) fell 40%, so the bot is getting out
- SA: bought with a quality score of 90.25/100 and $75,822 in the pool, held 6.3 hours. Result -100.00% (-$0.0110). Highest price reached: +2.50% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SOLC: bought with a quality score of 96.38/100 and $79,633 in the pool, held 1.6 hours. Result -33.51% (-$0.0042). Highest price reached: +55.09% against the buy price. How it ended: stop-loss: the price fell 99.9% below the buy price; remaining value below the network fee

## If this were real money
- Real trades pay extra network fees. Here that would add about $1.38, leaving $251.33 locked in.
- Each coin also needs a refundable deposit of about $0.1266 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- SKYNET: price +53.17% since the buy, spent $0.0058, paper profit or loss -$0.0058, quality score 33.85/100 (selling is being retried) - G7e3ncg43pWfPqwq8XME8XhnCjJi6gk9w3oaxuY8rjaf
- DOF: price +0.00% since the buy, spent $0.0099, paper profit or loss -$0.0099, quality score 37.6/100 (selling is being retried) - PWTGdCh9cWBSP9Apxrpn7rBVEkZfZoprVEzBvcqpump

## Watch list
9 coins on the watch list (passed the first checks, waiting for a good moment to buy). 10 more are still being checked.
- Harry: quality score 96.25/100. Why not bought yet: price is already 41% above its lowest recent level, so the bot does not chase it - Gng775aP9eYx8sy75T9UnqQZzzYzboiiufFVwcPmY9RE
- HELP: quality score 90.23/100. Why not bought yet: price already rose a lot in the last hour (+60.72%), so it is probably too late - 54eRMTvcsREkXyxG2X2tJQeCqCy5gtrEEkZ3FJRWY29
- JELLYT: quality score 90.16/100. Why not bought yet: entry candidate - BB7uV1ws9JaFiLAmDJDHDbdZ9N9Zx4cNRYX273uXuWU6
- WOBBLES: quality score 82.88/100. Why not bought yet: price already rose a lot in the last hour (+397.44%), so it is probably too late - 6T3ddwrgRcVcBzXSdFWW56Vsxn2w4zbyTrKHhh3FNQX9
- Santa: quality score 82.19/100. Why not bought yet: price already rose a lot in the last hour (+1672.96%), so it is probably too late - BTrUWV99m2b3TueGoLbR3BYqaf73NTGb4XmQjLJacq3e
- CATE: quality score 76.82/100. Why not bought yet: quality score 76.82/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - 662qdE5BAav1oPDHUxJ7f2RthaUr4Qo4ZZXjzFYZWP4j
- HELP: quality score 74.1/100. Why not bought yet: quality score 74.1/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - CbUGd5CHTeD2ib34vvXN8sN5RA9Kf3zZWXkL1PpyN3K8
- 2099: quality score 72.94/100. Why not bought yet: quality score 72.94/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - 8eqMdNx9QRWSaHznwbXb88YuWwLUzCzdxZ66bpvWGcGP
- KEKIUS: quality score 72.06/100. Why not bought yet: quality score 72.06/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - BoKb9dXK4E4L8wMrPgA6szVU8jsqSyjUMUZk4JpZjujQ

## What happened this run (run number 5739)
- New coins found: 30
- COULD NOT SELL (practice) SKYNET: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) DOF: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- WATCHING 2099: quality score 72.94/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%)
- WATCHING Santa: price already rose a lot in the last hour (+1672.96%), so it is probably too late; price is already 1485% above its lowest recent level, so the bot does not chase it
- WATCHING WOBBLES: price already rose a lot in the last hour (+397.44%), so it is probably too late; price is already 352% above its lowest recent level, so the bot does not chase it
- WATCHING KEKIUS: quality score 72.06/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is spiking (+13.92% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+166.09%), so it is probably too late;
- WATCHING HELP: price already rose a lot in the last hour (+60.72%), so it is probably too late
- WATCHING CATE: quality score 76.82/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price already rose a lot in the last hour (+191.12%), so it is probably too late; price is already 188% above its lowest recent level, so the bot does not chase it
- WATCHING HELP: quality score 74.1/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price has been weak over the last hour (-99.67%)
- WATCHING Harry: price is already 41% above its lowest recent level, so the bot does not chase it
- WATCHING JELLYT: the loss limit for today is reached, so new buying is paused
- SKIPPED FOR NOW SANTA: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW DOOB: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW son12: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW LNKSHV: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW SOOTS: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW HA31: too few different buyers in the last hour: 15, the bot needs at least 20
- REJECTED FOR GOOD Pilly: 10 wallets hold 99.5% of all coins (limit 45%); one wallet holds 99.5% of all coins (limit 15%)

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for SKYNET: 5,860 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for DOF: a price far bigger than the money in the pool could support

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
