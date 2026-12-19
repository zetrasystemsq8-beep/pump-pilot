# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-19 08:30 UTC. The bot has run 3970 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.6838. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$254.11**. You started with $1.00, so that is +25311.47%.
- The bot is holding **3 coins** right now (see "Coins held" below).
- 67 trades finished so far: **13 won, 54 lost**. Profit or loss locked in: $253.15.
- This run found **39 new coins** and made 12 decisions: 0 bought, 0 sold, 3 could not be sold (nobody will buy them), 6 on the watch list, 3 said no.
- The most common reasons for saying no: money drained out of the pool (liquidity) (1); too little money in the pool (liquidity) (1); quality score too low (1).
- **4 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 64 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $254.11 (+25311.47%)
- Cash: $254.11. The bot may spend $127.45 of it; $126.66 is kept back as a safety reserve.
- Coins held: 3. Coins sold completely: 67.
- Books check: start $1.00 plus locked-in result $253.15 should equal cash $254.11 plus $0.0344 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0918 at today's prices, about $0.0000 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $253.15
- Profit or loss only on paper (coins not sold yet): -$0.0344. This is not real profit until the coin is sold.
- Costs paid so far: $13.67 (platform fees $3.22, network fees $0.0383, price slippage $10.41)
- Trades won / lost: 13 / 54 (19% won)
- Average result per finished trade: +32654.61%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 45
- Best coin: READTWEET +503.03% (sold)
- Worst coin: three -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 64 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$0.9871 over 64 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.2807. Those extra fees alone cost $0.7064, which is why trades this small could never work with real money.
- Win rate: 2% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.03 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0321. Average losing trade: -$0.0162
- Expectancy (average result per trade): -$0.0154 (-156.39% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -173.77%
- Per-trade Sharpe-like ratio: -2.20
- Biggest fall in value from finished trades: 98.7%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (64 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3489, win rate 0%
  - no-chase-v1: 42 trades, net -$0.6383, win rate 2%

## Finished trades (newest first)
- 39 of 67 finished trades lost almost everything (the coin crashed or its pool was emptied).
- tip: bought with a quality score of 83.67/100 and $39,322 in the pool, held 10 minutes. Result -37.75% (-$0.0036). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 27.2% below the buy price
- Friday: bought with a quality score of 100/100 and $119,468 in the pool, held 6.9 hours. Result -32.99% (-$0.0044). Highest price reached: +64.15% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- AGE: bought with a quality score of 99.34/100 and $122,545 in the pool, held 7.1 hours. Result -100.00% (-$0.0132). Highest price reached: +27.62% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SECRETWAR: bought with a quality score of 100/100 and $104,779 in the pool, held 7.5 hours. Result -32.60% (-$0.0043). Highest price reached: +118.39% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- CatFi: bought with a quality score of 89.3/100 and $25,269 in the pool, held 6.6 hours. Result -100.00% (-$0.0095). Highest price reached: +31.75% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- LENS: bought with a quality score of 90.25/100 and $123,838 in the pool, held 9.1 hours. Result -34.26% (-$0.0037). Highest price reached: +64.10% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- LOVEBENCH: bought with a quality score of 82.87/100 and $23,429 in the pool, held 6.8 hours. Result -100.00% (-$0.0083). Highest price reached: +35.70% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- DOOMSDAY: bought with a quality score of 90.25/100 and $88,066 in the pool, held 6.7 hours. Result -100.00% (-$0.0110). Highest price reached: +19.41% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- KATAKANA: bought with a quality score of 86.36/100 and $26,620 in the pool, held 7.4 hours. Result -33.06% (-$0.0033). Highest price reached: +60.49% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- MONA: bought with a quality score of 96.25/100 and $126,047 in the pool, held 6.2 hours. Result -100.00% (-$0.0107). Highest price reached: +2.38% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Kuminga: bought with a quality score of 96.25/100 and $107,219 in the pool, held 6.9 hours. Result -30.60% (-$0.0032). Highest price reached: +82.47% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- FISH: bought with a quality score of 96.58/100 and $124,215 in the pool, held 9.3 hours. Result -35.29% (-$0.0040). Highest price reached: +88.58% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- TOYS: bought with a quality score of 84.12/100 and $23,969 in the pool, held 6.6 hours. Result -100.00% (-$0.0075). Highest price reached: +5.38% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- TOYS: bought with a quality score of 90.25/100 and $75,141 in the pool, held 6.4 hours. Result -100.00% (-$0.0093). Highest price reached: +6.10% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Optimus: bought with a quality score of 97.05/100 and $92,263 in the pool, held 11.6 hours. Result -32.57% (-$0.0042). Highest price reached: +125.38% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.7651, leaving $252.38 locked in.
- Each coin also needs a refundable deposit of about $0.1231 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- TRD: price -4.28% since the buy, spent $0.0111, paper profit or loss -$0.0111, quality score 29.98/100 (selling is being retried) - 12dhUg94YVr16jjBnkJjKufpnDreCw1koWswv5urBWc7
- WAJ: price +496.56% since the buy, spent $0.0128, paper profit or loss -$0.0128, quality score 15.1/100 (selling is being retried) - EAAnuHrW1vACGGNngJu5QcWSkaJRkR89NYSgsTyLysES
- three: price +3.33% since the buy, spent $0.0105, paper profit or loss -$0.0105, quality score 30.1/100 (selling is being retried) - 6gxA9PTFD8cnVXaXGroDgxxnVdQa6Jobg5tFDbVk52a

## Watch list
6 coins on the watch list (passed the first checks, waiting for a good moment to buy). 13 more are still being checked.
- STEVE: quality score 94/100. Why not bought yet: price already rose a lot in the last hour (+380.21%), so it is probably too late - DRwrHhGvUZVk91P5krpMNPKwCHLDQEf7ExGjdBMCER1c
- XQC: quality score 85.14/100. Why not bought yet: price is spiking (+12.57% in 5 minutes), and the bot does not chase sudden jumps - 7KQUcKqieVdBbnNHnGZddxviWpXoJiufQb5Ec2WpjgFW
- e/opt: quality score 81.5/100. Why not bought yet: price already rose a lot in the last hour (+384.00%), so it is probably too late - 5ESkE6PZeMoxEyAST4kyhC5o5tehHNq6NDtnSCQUJ2KW
- STEVE: quality score 78.96/100. Why not bought yet: quality score 78.96/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - 9Ezywv8t7Ty6vVM4Nsse3brttVGfZUgT84C9rT6GMVAu
- TRD: quality score 72.84/100. Why not bought yet: quality score 72.84/100 (a buy needs 80+ and at least 85% of the data visible; it can see 93%) - EaqHVxE1avS8x6H4VCe5b3QpQMJSX6SegBHQ1VZZ2MQW
- Blanda: quality score 72.4/100. Why not bought yet: quality score 72.4/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - B9o8gpMMxHm7qKP5nCNi4DopRD2MsGdk9MYrmwCUKwUo

## What happened this run (run number 3970)
- New coins found: 39
- COULD NOT SELL (practice) TRD: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) WAJ: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) three: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- WATCHING STEVE: price already rose a lot in the last hour (+380.21%), so it is probably too late; price is already 501% above its lowest recent level, so the bot does not chase it
- WATCHING TRD: quality score 72.84/100 (a buy needs 80+ and at least 85% of the data visible; it can see 93%); missing safety facts: the creator's share; price already rose a lot in the last hour (+214.30%), so it is probably too late; price is already 219% above its lowest 
- WATCHING e/opt: price already rose a lot in the last hour (+384.00%), so it is probably too late; price is already 376% above its lowest recent level, so the bot does not chase it
- WATCHING STEVE: quality score 78.96/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is spiking (+11.58% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+396.23%), so it is probably too late;
- WATCHING XQC: price is spiking (+12.57% in 5 minutes), and the bot does not chase sudden jumps; price is already 42% above its lowest recent level, so the bot does not chase it
- WATCHING Blanda: quality score 72.4/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is falling right now (-6.19% in the last 5 minutes); price already rose a lot in the last hour (+123.91%), so it is probably too late; price is already 75% ab
- SKIPPED FOR NOW Q48: too little money in the pool (liquidity): $3,986, the bot needs at least $8,000
- SKIPPED FOR NOW SC: quality score 39.38/100 is below the 65 needed to be watched
- REJECTED FOR GOOD SLLM: money in the pool (liquidity) is down 100% from its recent high

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for TRD: a price far bigger than the money in the pool could support
- ignored an impossible-looking price for WAJ: a price far bigger than the money in the pool could support
- ignored an impossible-looking price for three: 10,270 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support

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
