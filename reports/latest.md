# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-21 12:15 UTC. The bot has run 4602 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.5204. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$253.95**. You started with $1.00, so that is +25295.13%.
- The bot is holding **10 coins** right now (see "Coins held" below).
- 84 trades finished so far: **16 won, 68 lost**. Profit or loss locked in: $253.03.
- This run found **34 new coins** and made 22 decisions: 0 bought, 0 sold, 9 could not be sold (nobody will buy them), 4 on the watch list, 8 said no.
- The most common reasons for saying no: too little money in the pool (liquidity) (6); too little trading (volume) (2).
- **7 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 81 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $253.95 (+25295.13%)
- Cash: $253.94. The bot may spend $127.27 of it; $126.66 is kept back as a safety reserve.
- Coins held: 10. Coins sold completely: 84.
- Books check: start $1.00 plus locked-in result $253.03 should equal cash $253.94 plus $0.0905 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.1130 at today's prices, about $0.0158 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $253.03
- Profit or loss only on paper (coins not sold yet): -$0.0748. This is not real profit until the coin is sold.
- Costs paid so far: $13.69 (platform fees $3.23, network fees $0.0492, price slippage $10.41)
- Trades won / lost: 16 / 68 (19% won)
- Average result per finished trade: +26032.77%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 67
- Best coin: READTWEET +503.03% (sold)
- Worst coin: YOK -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 81 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$1.24 over 81 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.4090. Those extra fees alone cost $0.8271, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.03 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0327. Average losing trade: -$0.0159
- Expectancy (average result per trade): -$0.0153 (-150.54% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -164.34%
- Per-trade Sharpe-like ratio: -2.38
- Biggest fall in value from finished trades: 123.6%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (81 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3375, win rate 0%
  - no-chase-v1: 59 trades, net -$0.8987, win rate 2%

## Finished trades (newest first)
- 53 of 84 finished trades lost almost everything (the coin crashed or its pool was emptied).
- SATOSHI: bought with a quality score of 87.23/100 and $31,596 in the pool, held 6.3 hours. Result -100.00% (-$0.0102). Highest price reached: +34.01% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SCLAUDE: bought with a quality score of 86.99/100 and $35,983 in the pool, held 50 minutes. Result +20.54% ($0.0022). Highest price reached: +89.96% against the buy price. How it ended: trailing stop: the price fell 37.1% from its highest point since the buy
- MISANTHROPIC: bought with a quality score of 100/100 and $70,606 in the pool, held 25 minutes. Result -28.75% (-$0.0042). Highest price reached: +4.90% against the buy price. How it ended: stop-loss: the price fell 26.5% below the buy price
- INSTAR: bought with a quality score of 96.25/100 and $78,206 in the pool, held 6.9 hours. Result -100.00% (-$0.0113). Highest price reached: +333.28% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- LOLCOIN: bought with a quality score of 84.1/100 and $23,698 in the pool, held 7.1 hours. Result +27.05% ($0.0022). Highest price reached: +334.65% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- ABF: bought with a quality score of 90.69/100 and $96,796 in the pool, held 6.8 hours. Result -100.00% (-$0.0103). Highest price reached: +16.30% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- RENTR: bought with a quality score of 96.25/100 and $78,295 in the pool, held 6.8 hours. Result -100.00% (-$0.0123). Highest price reached: +20.84% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- CHRISTMAS: bought with a quality score of 90.25/100 and $132,795 in the pool, held 3.0 hours. Result +32.02% ($0.0032). Highest price reached: +47.58% against the buy price. How it ended: money in the pool (liquidity) fell 100%, so the bot is getting out
- INSTAR: bought with a quality score of 90.25/100 and $86,189 in the pool, held 6.9 hours. Result -100.00% (-$0.0104). Highest price reached: +36.07% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- USPR: bought with a quality score of 96.51/100 and $101,807 in the pool, held 6.7 hours. Result -100.00% (-$0.0127). Highest price reached: +35.14% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SCHRO: bought with a quality score of 96.25/100 and $74,836 in the pool, held 7.0 hours. Result -100.00% (-$0.0129). Highest price reached: +37.02% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- CIF: bought with a quality score of 89.96/100 and $33,245 in the pool, held 6.8 hours. Result -22.15% (-$0.0025). Highest price reached: +137.81% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SuperGeorg: bought with a quality score of 89.31/100 and $140,910 in the pool, held 8.6 hours. Result -35.00% (-$0.0036). Highest price reached: +62.78% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- LIPLIGHT: bought with a quality score of 91.38/100 and $30,825 in the pool, held 7.2 hours. Result -100.00% (-$0.0110). Highest price reached: +421.64% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- three: bought with a quality score of 89.13/100 and $77,052 in the pool, held 6.2 hours. Result -100.00% (-$0.0105). Highest price reached: +3.33% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.9845, leaving $252.04 locked in.
- Each coin also needs a refundable deposit of about $0.1180 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- Cheese: price +28.51% since the buy, spent $0.0137, paper profit or loss $0.0021, quality score 94.57/100 - 5kMez1eEsZ8FVTaukwrn2vyuGLEXGBCpfK5SRkqPpump
- FRANKIE: price +149.97% since the buy, spent $0.0063, paper profit or loss -$0.0063, quality score 33.79/100 (selling is being retried) - G4dpm25xe6fZwU2QWiWtTEAFLUnSxDWVNfedzj88AsTW
- BETKOIN: price -10.77% since the buy, spent $0.0123, paper profit or loss -$0.0123, quality score 21.97/100 (selling is being retried) - J8dcCMb1iUriAjvpsWngdNcjs27bYX6cWSUYpaKd8kS
- USFF: price +16.74% since the buy, spent $0.0119, paper profit or loss -$0.0119, quality score 22.6/100 (selling is being retried) - K9QgSzCdFvMjm6LF9AqtPN44RMpMDWm517eW25PJLfx
- Quant: price +8.66% since the buy, spent $0.0099, paper profit or loss -$0.0099, quality score 22.6/100 (selling is being retried) - QHkY5c95RPiWDAEkE1pvKgaPPGCsJVkxTegWMMKNnRW
- Timothée: price +3.34% since the buy, spent $0.0113, paper profit or loss -$0.0113, quality score 30.1/100 (selling is being retried) - HVinfGdwhucu5JpL5Cs5bxAhLjAp3Y4hPVuzUi5dAHt
- FatBird: price +43.84% since the buy, spent $0.0078, paper profit or loss -$0.0078, quality score 33.85/100 (selling is being retried) - FSft5KiCeaMHSvXja9UjmJtKw31c2XUBAHGkSRhv2wnd
- MIRIN: price +104.66% since the buy, spent $0.0042, paper profit or loss -$0.0042, quality score 30.1/100 (selling is being retried) - Ghc32qaYwqGqtut83UtWf1oJjX1rgWP36QN7ASFPrQSb
- YOK: price -1.34% since the buy, spent $0.0081, paper profit or loss -$0.0081, quality score 15.1/100 (selling is being retried) - 6nffTjQ6LbQ3kASSFDDfUWwTLiScYj1ga1XPt3hZjbxf
- CCM: price +133.90% since the buy, spent $0.0052, paper profit or loss -$0.0052, quality score 42.3/100 (selling is being retried) - Ca5EhG6totYfhsZeeuS8D4zqf5uLs16k6F1EFkRDq6bp

## Watch list
4 coins on the watch list (passed the first checks, waiting for a good moment to buy). 16 more are still being checked.
- CCAT: quality score 89.71/100. Why not bought yet: price is spiking (+14.00% in 5 minutes), and the bot does not chase sudden jumps - 9twrfmNTvcdgnniFfEEsgaRiK1QCu4SKmdbjGWDpKf4b
- POPCAT: quality score 84.81/100. Why not bought yet: price is spiking (+16.21% in 5 minutes), and the bot does not chase sudden jumps - 7L5s6VsCHVdkK1Ardfex2gTGwRKFvttZA5DNT99tpump
- 登月信徒: quality score 79.51/100. Why not bought yet: quality score 79.51/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - AyuxCatJKYvi3GP8YrHXBx51BqveQrE7gFT8Kk5XfW1u
- PumpMas: quality score 65.42/100. Why not bought yet: quality score 65.42/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - D3oX6s4Qjeyyph52GjMjyw3HdQhiosPgVDquHFBE3XtM

## What happened this run (run number 4602)
- New coins found: 34
- COULD NOT SELL (practice) FRANKIE: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) BETKOIN: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) USFF: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) Quant: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) Timothée: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) FatBird: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) MIRIN: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) YOK: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) CCM: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- HOLDING Cheese: keeping it: +28.51% since the buy, quality score 94.57/100
- WATCHING PumpMas: quality score 65.42/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets; price already rose a lot in the last hour (+627.75%), so it is probably too late; price is already 582% abov
- WATCHING 登月信徒: quality score 79.51/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is spiking (+43.77% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+363.94%), so it is probably too late;
- WATCHING POPCAT: price is spiking (+16.21% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+210.29%), so it is probably too late; price is already 194% above its lowest recent level, so the bot does not chase it
- WATCHING CCAT: price is spiking (+14.00% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+90.34%), so it is probably too late; price is already 69% above its lowest recent level, so the bot does not chase it
- SKIPPED FOR NOW OFFICENOUN: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW LIONV: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW FERSPE: too little money in the pool (liquidity): $3,936, the bot needs at least $8,000
- SKIPPED FOR NOW FHC: too little money in the pool (liquidity): $3,537, the bot needs at least $8,000
- SKIPPED FOR NOW RHINOCEROS: too little money in the pool (liquidity): $3,899, the bot needs at least $8,000
- SKIPPED FOR NOW STENKS: too little money in the pool (liquidity): $3,279, the bot needs at least $8,000
- SKIPPED FOR NOW CDXNN: too little money in the pool (liquidity): $5,006, the bot needs at least $8,000
- SKIPPED FOR NOW ETHY: too little money in the pool (liquidity): $2,542, the bot needs at least $8,000

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for FRANKIE: 57 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for USFF: 9,718 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for Quant: 10,023 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for Timothée: 10,751 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for FatBird: 4,807 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for CCM: 55 times the price one check earlier; a price far bigger than the money in the pool could support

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
