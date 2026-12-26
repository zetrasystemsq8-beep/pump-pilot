# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-26 07:00 UTC. The bot has run 5999 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.1770. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$253.61**. You started with $1.00, so that is +25260.79%.
- The bot is holding **10 coins** right now (see "Coins held" below).
- 134 trades finished so far: **18 won, 116 lost**. Profit or loss locked in: $252.68.
- This run found **29 new coins** and made 23 decisions: 1 bought, 0 sold, 7 could not be sold (nobody will buy them), 5 on the watch list, 8 said no.
- The most common reasons for saying no: too little trading (volume) (3); quality score too low (2); too little money in the pool (liquidity) (2).
- **9 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $253.61 (+25260.79%)
- Cash: $253.58. The bot may spend $126.92 of it; $126.66 is kept back as a safety reserve.
- Coins held: 10. Coins sold completely: 134.
- Books check: start $1.00 plus locked-in result $252.68 should equal cash $253.58 plus $0.0963 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.1084 at today's prices, about $0.0256 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $252.68
- Profit or loss only on paper (coins not sold yet): -$0.0706. This is not real profit until the coin is sold.
- Costs paid so far: $13.73 (platform fees $3.24, network fees $0.0722, price slippage $10.43)
- Trades won / lost: 18 / 116 (13% won)
- Average result per finished trade: +16296.59%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 109
- Best coin: READTWEET +503.03% (sold)
- Worst coin: FMM -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**
- Net result after realistic costs: -$2.07 over 131 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.7509. Those extra fees alone cost $1.32, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.02 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0322. Average losing trade: -$0.0162
- Expectancy (average result per trade): -$0.0158 (-149.79% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -158.63%
- Per-trade Sharpe-like ratio: -2.90
- Biggest fall in value from finished trades: 206.9%
- Checks that must all pass before the strategy counts as proven:
  - passed: enough finished trades (131 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3467, win rate 0%
  - no-chase-v1: 109 trades, net -$1.72, win rate 1%

## Finished trades (newest first)
- 92 of 134 finished trades lost almost everything (the coin crashed or its pool was emptied).
- USFF: bought with a quality score of 97.94/100 and $62,544 in the pool, held 6.3 hours. Result -100.00% (-$0.0143). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SKYNET: bought with a quality score of 95.59/100 and $148,168 in the pool, held 8.8 hours. Result -34.55% (-$0.0040). Highest price reached: +53.17% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- DOF: bought with a quality score of 92.31/100 and $197,646 in the pool, held 7.7 hours. Result -100.00% (-$0.0099). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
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

## If this were real money
- Real trades pay extra network fees. Here that would add about $1.44, leaving $251.24 locked in.
- Each coin also needs a refundable deposit of about $0.1221 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- USFF: price +0.00% since the buy, spent $0.0100, paper profit or loss -$0.0100, quality score 37.55/100 (selling is being retried) - 3eRmcj7DbYwvzXMXKRGBzmrrMiDLLf3TX1U5D3uQpump
- TIRED: price +166.31% since the buy, spent $0.0107, paper profit or loss -$0.0107, quality score 30.1/100 (selling is being retried) - 12Ey4BcaJxAeGWu4Kap1Go8qdLJAL3XHouwhxEvBEYoB
- JELLYT: price +27.98% since the buy, spent $0.0104, paper profit or loss -$0.0104, quality score 30.1/100 (selling is being retried) - 8rByLE24QCa6KzmrAh51vkSHa4byqVvVbFCFHMekjy6
- ZECARD: price +25.68% since the buy, spent $0.0093, paper profit or loss -$0.0093, quality score 26.35/100 (selling is being retried) - DaBH9HiN32K1ujW1XfXTFf6CJxGvpYbhw3rYaDRF4xGW
- USFF: price +0.00% since the buy, spent $0.0091, paper profit or loss -$0.0012, quality score 88.23/100 - 47MpD2CfEZEmJESzkrAmtGi74ieuWC96o1hRRbTDpump
- GOAT: price -93.42% since the buy, spent $0.0097, paper profit or loss -$0.0097, quality score 34.43/100 (selling is being retried) - BXJ5YtFSobtmwtmcCRwMHL2d242FqqUBxcAZdbG9hG4P
- HELP: price +29.01% since the buy, spent $0.0093, paper profit or loss -$0.0093, quality score 30.1/100 (selling is being retried) - J8hmuJRBXCCxspEoudYh94tyrPVi7UE9RjzRNgnYCXw
- FMM: price +38.64% since the buy, spent $0.0075, paper profit or loss -$0.0075, quality score 59.25/100 (selling is being retried) - 6rkBkaLpEKwo1BPScWKV68wqV4GyGBLr84e7x7szrLMq
- USOV: price +0.00% since the buy, spent $0.0114, paper profit or loss -$0.0013, quality score 97.58/100 - BWmE62aj1c5dgZMM1D5zrJgPBbJxicgDVz2DEUTpump
- DUET: price +0.00% since the buy, spent $0.0087, paper profit or loss -$0.0012, quality score 89.86/100 - 75c6iGcDRG3KXpiRwxFZceC7RLY1scBGjaCzPubcqNmS

## Watch list
5 coins on the watch list (passed the first checks, waiting for a good moment to buy). 13 more are still being checked.
- Coin: quality score 94.95/100. Why not bought yet: price already rose a lot in the last hour (+99.00%), so it is probably too late - CnZANjKMxLaM7ykr8WdVVaG4Vv2zKM2s5kC93ucx1RrV
- JELLYT: quality score 90.45/100. Why not bought yet: price is spiking (+19.52% in 5 minutes), and the bot does not chase sudden jumps - 2WR1Kw9zyRpQQugXVsyNfSfvEAoJS7uAsrwjsK5p1db2
- LIBRE: quality score 84.84/100. Why not bought yet: price already rose a lot in the last hour (+241.52%), so it is probably too late - 6krDCZrssHHVPPAErBSQUxsV8sh3ZCosy2WmdxM11uZu
- SOLC: quality score 81.05/100. Why not bought yet: price already rose a lot in the last hour (+648.26%), so it is probably too late - 5Yz5esoAjQwNC5HkhD7wGDVBp7AxWLpNLQvEfGTVMaoN
- SANT: quality score 79.62/100. Why not bought yet: quality score 79.62/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - HAPAzuVfxSpBncsXSQeQnoQ68Q9ZTXh4uUEU5MoM64pi

## What happened this run (run number 5999)
- New coins found: 29
- BOUGHT (practice) DUET: quality score 89.86/100; buying and selling is expected to cost about 13.7% in fees and slippage
- COULD NOT SELL (practice) USFF: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) TIRED: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) JELLYT: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) ZECARD: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) GOAT: stop-loss: the price fell 93.4% below the buy price. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) HELP: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) FMM: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- HOLDING USFF: keeping it: +0.00% since the buy, quality score 88.23/100
- HOLDING USOV: keeping it: +0.00% since the buy, quality score 97.58/100
- WATCHING Coin: price already rose a lot in the last hour (+99.00%), so it is probably too late; price is already 363% above its lowest recent level, so the bot does not chase it
- WATCHING JELLYT: price is spiking (+19.52% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+243.78%), so it is probably too late; price is already 854% above its lowest recent level, so the bot does not chase it
- WATCHING SOLC: price already rose a lot in the last hour (+648.26%), so it is probably too late; price is already 638% above its lowest recent level, so the bot does not chase it
- WATCHING SANT: quality score 79.62/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING LIBRE: price already rose a lot in the last hour (+241.52%), so it is probably too late; price is already 215% above its lowest recent level, so the bot does not chase it
- SKIPPED FOR NOW CRM: quality score 57.91/100 is below the 65 needed to be watched
- SKIPPED FOR NOW Pyon: quality score 55.83/100 is below the 65 needed to be watched
- SKIPPED FOR NOW ARRAKEEN: too little trading in the last hour (volume): $93.23, the bot needs at least $2,000
- SKIPPED FOR NOW BetOnBlak: too little trading in the last hour (volume): $756.72, the bot needs at least $2,000
- SKIPPED FOR NOW grinch: too little trading in the last hour (volume): $292.61, the bot needs at least $2,000
- SKIPPED FOR NOW SOOTS: too little money in the pool (liquidity): $4,779, the bot needs at least $8,000
- SKIPPED FOR NOW FIDEL: too little money in the pool (liquidity): $3,998, the bot needs at least $8,000
- REJECTED FOR GOOD CUBA: money in the pool (liquidity) is down 100% from its recent high

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for USFF: a price far bigger than the money in the pool could support
- ignored an impossible-looking price for TIRED: a price far bigger than the money in the pool could support
- ignored an impossible-looking price for JELLYT: 8,104 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for ZECARD: 16,425 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for GOAT: a price far bigger than the money in the pool could support
- ignored an impossible-looking price for HELP: 7,851 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for FMM: 6,325 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for USOV: a price far bigger than the money in the pool could support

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
