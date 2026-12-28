# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-28 20:25 UTC. The bot has run 6746 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.0863. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$253.52**. You started with $1.00, so that is +25251.72%.
- The bot is **not holding any coins** right now.
- 150 trades finished so far: **19 won, 131 lost**. Profit or loss locked in: $252.52.
- This run found **35 new coins** and made 16 decisions: 0 bought, 0 sold, 13 on the watch list, 3 said no.
- The most common reasons for saying no: too little trading (volume) (2); quality score too low (1).
- **1 problem reported this run** (see "Warnings"). The bot never buys when data is missing.
- **NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $253.52 (+25251.72%)
- Cash: $253.52. The bot may spend $126.85 of it; $126.66 is kept back as a safety reserve.
- Coins held: 0. Coins sold completely: 150.
- Books check: start $1.00 plus locked-in result $252.52 should equal cash $253.52 plus $0.0000 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0000 at today's prices, about $0.0000 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $252.52
- Profit or loss only on paper (coins not sold yet): $0.0000. This is not real profit until the coin is sold.
- Costs paid so far: $13.74 (platform fees $3.24, network fees $0.0742, price slippage $10.43)
- Trades won / lost: 19 / 131 (13% won)
- Average result per finished trade: +14548.41%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 118
- Best coin: READTWEET +503.03% (sold)
- Worst coin: GTFS -100.00% (written off, could not be sold)

## Scorecard: is the strategy any good?
**NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**
- Net result after realistic costs: -$2.33 over 147 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.9122. Those extra fees alone cost $1.41, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.01 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0323. Average losing trade: -$0.0162
- Expectancy (average result per trade): -$0.0158 (-149.84% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -157.77%
- Per-trade Sharpe-like ratio: -3.05
- Biggest fall in value from finished trades: 232.7%
- Checks that must all pass before the strategy counts as proven:
  - passed: enough finished trades (147 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3458, win rate 0%
  - no-chase-v1: 125 trades, net -$1.98, win rate 1%

## Finished trades (newest first)
- 108 of 150 finished trades lost almost everything (the coin crashed or its pool was emptied).
- GTFS: bought with a quality score of 96.22/100 and $122,078 in the pool, held 11.7 hours. Result -100.00% (-$0.0136). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- DOF: bought with a quality score of 97.61/100 and $95,704 in the pool, held 12.8 hours. Result -100.00% (-$0.0142). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- GTFS: bought with a quality score of 88.24/100 and $6,384,042 in the pool, held 6.3 hours. Result -100.00% (-$0.0116). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- DOF: bought with a quality score of 97.7/100 and $97,498 in the pool, held 10.9 hours. Result -100.00% (-$0.0139). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- USFF: bought with a quality score of 96.94/100 and $245,058 in the pool, held 14.6 hours. Result -100.00% (-$0.0138). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- HNY2027: bought with a quality score of 88/100 and $119,598 in the pool, held 4.3 hours. Result +18.29% ($0.0020). Highest price reached: +32.38% against the buy price. The pool was emptied. How it ended: money in the pool (liquidity) fell 100%, so the bot is getting out
- USFF: bought with a quality score of 82.92/100 and $75,066 in the pool, held 15.1 hours. Result -100.00% (-$0.0091). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- USOV: bought with a quality score of 97.51/100 and $144,452 in the pool, held 9.7 hours. Result -100.00% (-$0.0114). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- DUET: bought with a quality score of 89.86/100 and $96,564 in the pool, held 7.3 hours. Result -100.00% (-$0.0087). Highest price reached: +32.38% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- FMM: bought with a quality score of 83.9/100 and $96,158 in the pool, held 7.6 hours. Result -100.00% (-$0.0075). Highest price reached: +38.64% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- HELP: bought with a quality score of 90.25/100 and $85,941 in the pool, held 6.8 hours. Result -100.00% (-$0.0093). Highest price reached: +29.01% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- GOAT: bought with a quality score of 90.34/100 and $98,907 in the pool, held 7.9 hours. Result -100.00% (-$0.0097). Highest price reached: +41.76% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- USFF: bought with a quality score of 82.43/100 and $99,718 in the pool, held 9.2 hours. Result -100.00% (-$0.0100). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- ZECARD: bought with a quality score of 87.49/100 and $28,005 in the pool, held 6.8 hours. Result -100.00% (-$0.0093). Highest price reached: +25.68% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- JELLYT: bought with a quality score of 90.25/100 and $85,909 in the pool, held 6.8 hours. Result -100.00% (-$0.0104). Highest price reached: +27.98% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $1.48, leaving $251.03 locked in.
- Each coin also needs a refundable deposit of about $0.1217 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- none

## Watch list
13 coins on the watch list (passed the first checks, waiting for a good moment to buy). 7 more are still being checked.
- Coin: quality score 83.5/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - 7XhoRQeKXBqTxph1ThizhtLEqKAHhty6B2kHsuac2vXY
- MONERO: quality score 80.57/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - 9BpvZf3e1Csvaqr8ddfEDBFwHV4yYv1o8qGPvFqrCWdb
- USOV: quality score 78.34/100. Why not bought yet: quality score 78.34/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - FxKmvsYMfyLCaBEeJB2JiDhfayZwDR5NyChiWU6YThRd
- NIFE: quality score 76.95/100. Why not bought yet: quality score 76.95/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - CbERodSg6ohXTau6tVPEfHqKhqzTi9x6mi59WPEiWXdG
- LANA: quality score 73.9/100. Why not bought yet: quality score 73.9/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 8bDd8fbZRzKUw7fFfXawKzp9eqEbgDyJBTgqDuvB6Jpw
- TOGI: quality score 73.3/100. Why not bought yet: quality score 73.3/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 4Rdj5kW6fd7TFfBb787vjG7kExcvWTFwkS7uZhoJCjG6
- FOLIO: quality score 72.6/100. Why not bought yet: quality score 72.6/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - DDwZ46rFQghYLPf1X3JXFVqgXQsGoy117jTmnGqwpump
- RTC: quality score 72.38/100. Why not bought yet: quality score 72.38/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - BA7rgpCKww2y5Eb2HfEKhcWakdb7uyZCkiJekUJ5mKPS
- FCR: quality score 70.83/100. Why not bought yet: quality score 70.83/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - CqWTjNpwKQDsyr6BMWto3sHV7kFaqmUEKFQeutN6UNRR
- SI: quality score 69.72/100. Why not bought yet: quality score 69.72/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 36HBSRQjXLGuoc413AMn4oSYxT6cbyLV3M2X1vwxpump
- Tequila: quality score 69.29/100. Why not bought yet: quality score 69.29/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 5iF2EJVRhKSPhFfGhtJ4h8NJGngSCyBQcyrHR9tovii
- PeaceCat: quality score 68.06/100. Why not bought yet: quality score 68.06/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 86YWiZ7JCsYRz8FpzGu59Zre1h412wBCPzWjCP2tfQNX
- SOULJA: quality score 66.54/100. Why not bought yet: quality score 66.54/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - DuY7sT6zPZkG3ZCdwM8bMwcQCLM6cF3G3eH6Xkrxi9mt

## What happened this run (run number 6746)
- New coins found: 35
- WATCHING Coin: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot in the last hour (+120.00%), so it is probably too late; price is already 558% above its lowest
- WATCHING SOULJA: quality score 66.54/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING FOLIO: quality score 72.6/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING LANA: quality score 73.9/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+13.21%
- WATCHING PeaceCat: quality score 68.06/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+12.42
- WATCHING RTC: quality score 72.38/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING TOGI: quality score 73.3/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot 
- WATCHING FCR: quality score 70.83/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING MONERO: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot in the last hour (+237.29%), so it is probably too late; price is already 234% above its lowest
- WATCHING NIFE: quality score 76.95/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING USOV: quality score 78.34/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+20.12
- WATCHING Tequila: quality score 69.29/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING SI: quality score 69.72/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is falling right n
- SKIPPED FOR NOW NJGL: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW SUNNYBAN: too little trading in the last hour (volume): $365.36, the bot needs at least $2,000
- SKIPPED FOR NOW 2099: quality score 61.56/100 is below the 65 needed to be watched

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
