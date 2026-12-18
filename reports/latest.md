# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-18 09:40 UTC. The bot has run 3695 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.7538. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$254.18**. You started with $1.00, so that is +25318.47%.
- The bot is holding **4 coins** right now (see "Coins held" below).
- 58 trades finished so far: **13 won, 45 lost**. Profit or loss locked in: $253.21.
- This run found **38 new coins** and made 16 decisions: 0 bought, 0 sold, 4 could not be sold (nobody will buy them), 4 on the watch list, 8 said no.
- The most common reasons for saying no: too little money in the pool (liquidity) (3); too little trading (volume) (2); money drained out of the pool (liquidity) (1).
- **5 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 55 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $254.18 (+25318.47%)
- Cash: $254.18. The bot may spend $127.52 of it; $126.66 is kept back as a safety reserve.
- Coins held: 4. Coins sold completely: 58.
- Books check: start $1.00 plus locked-in result $253.21 should equal cash $254.18 plus $0.0296 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0374 at today's prices, about $0.0000 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $253.21
- Profit or loss only on paper (coins not sold yet): -$0.0296. This is not real profit until the coin is sold.
- Costs paid so far: $13.66 (platform fees $3.22, network fees $0.0345, price slippage $10.40)
- Trades won / lost: 13 / 45 (22% won)
- Average result per finished trade: +37731.54%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 36
- Best coin: READTWEET +503.03% (sold)
- Worst coin: LOVEBENCH -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 55 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$0.7899 over 55 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.2194. Those extra fees alone cost $0.5705, which is why trades this small could never work with real money.
- Win rate: 2% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.04 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0331. Average losing trade: -$0.0152
- Expectancy (average result per trade): -$0.0144 (-147.62% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -167.64%
- Per-trade Sharpe-like ratio: -1.95
- Biggest fall in value from finished trades: 79.0%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (55 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3264, win rate 0%
  - no-chase-v1: 33 trades, net -$0.4635, win rate 3%

## Finished trades (newest first)
- 31 of 58 finished trades lost almost everything (the coin crashed or its pool was emptied).
- MONA: bought with a quality score of 96.25/100 and $126,047 in the pool, held 6.2 hours. Result -100.00% (-$0.0107). Highest price reached: +2.38% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Kuminga: bought with a quality score of 96.25/100 and $107,219 in the pool, held 6.9 hours. Result -30.60% (-$0.0032). Highest price reached: +82.47% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- FISH: bought with a quality score of 96.58/100 and $124,215 in the pool, held 9.3 hours. Result -35.29% (-$0.0040). Highest price reached: +88.58% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- TOYS: bought with a quality score of 84.12/100 and $23,969 in the pool, held 6.6 hours. Result -100.00% (-$0.0075). Highest price reached: +5.38% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- TOYS: bought with a quality score of 90.25/100 and $75,141 in the pool, held 6.4 hours. Result -100.00% (-$0.0093). Highest price reached: +6.10% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Optimus: bought with a quality score of 97.05/100 and $92,263 in the pool, held 11.6 hours. Result -32.57% (-$0.0042). Highest price reached: +125.38% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- POICHONK: bought with a quality score of 86.96/100 and $23,492 in the pool, held 6.9 hours. Result -100.00% (-$0.0087). Highest price reached: +13.80% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- POICHONK: bought with a quality score of 92.33/100 and $72,702 in the pool, held 6.3 hours. Result -100.00% (-$0.0099). Highest price reached: +4.88% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Meme: bought with a quality score of 86.79/100 and $27,427 in the pool, held 6.2 hours. Result -100.00% (-$0.0082). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Anthropic: bought with a quality score of 96.25/100 and $133,434 in the pool, held 6.8 hours. Result -100.00% (-$0.0119). Highest price reached: +12.58% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- MCU: bought with a quality score of 80.27/100 and $116,058 in the pool, held 6.5 hours. Result -100.00% (-$0.0090). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- USQR: bought with a quality score of 88.38/100 and $94,331 in the pool, held 7.0 hours. Result -100.00% (-$0.0103). Highest price reached: +25.55% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- MSANTA: bought with a quality score of 100/100 and $73,934 in the pool, held 7.4 hours. Result -100.00% (-$0.0144). Highest price reached: +44.58% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- READTWEET: bought with a quality score of 86.42/100 and $27,584 in the pool, held 45 minutes. Result +503.03% ($0.0442). Highest price reached: +556.86% against the buy price. How it ended: take-profit: the price is +556.86% above the buy price, so everything is sold
- ORDILINK: bought with a quality score of 80.72/100 and $54,699 in the pool, held 7.5 hours. Result -100.00% (-$0.0085). Highest price reached: +2.68% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.6899, leaving $252.52 locked in.
- Each coin also needs a refundable deposit of about $0.1129 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- KATAKANA: price +60.31% since the buy, spent $0.0050, paper profit or loss -$0.0050, quality score 15.01/100 (selling is being retried) - Eh585DDuaqFsGz2JkWLY9UkzCy93ZmjGx57UsaDHmv2x
- DOOMSDAY: price +19.41% since the buy, spent $0.0110, paper profit or loss -$0.0110, quality score 33.85/100 (selling is being retried) - 9YbzCTCRqLJ2CAR9pAmjVVbkTcNgF4hFc92Cp2d4eeLE
- LENS: price +64.10% since the buy, spent $0.0053, paper profit or loss -$0.0053, quality score 37.42/100 (selling is being retried) - 7kmbkStkcxNRYfgWguwyYiAHtuM2mmcEXUJGUfCZcWMK
- LOVEBENCH: price +18.65% since the buy, spent $0.0083, paper profit or loss -$0.0083, quality score 33.85/100 (selling is being retried) - Dx52tCDrEFkduGjXa1Vrn6wLYyAXmrAckz9BCPwjvwzy

## Watch list
4 coins on the watch list (passed the first checks, waiting for a good moment to buy). 15 more are still being checked.
- pixel: quality score 93.25/100. Why not bought yet: price is spiking (+10.55% in 5 minutes), and the bot does not chase sudden jumps - GsAh3KUDwYu6JDR3UKyAvkZZnsUKqWjNnNyy6bK5KN15
- pixel: quality score 90.25/100. Why not bought yet: price is spiking (+11.54% in 5 minutes), and the bot does not chase sudden jumps - 8QCFhbyttMr6NrwL9KP6hiGxAufcxgRoC5XLm4H3RDbE
- Donut: quality score 79.62/100. Why not bought yet: quality score 79.62/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - 5PFLnihnjUS13yoEnxY3WSTPMQq7a31Abr8WJ8HpvZGT
- DONUT: quality score 69.39/100. Why not bought yet: quality score 69.39/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - 4DrTYwvQja41jxxJM5PEm9peKUuuRkNfKd7eUnm1HkRY

## What happened this run (run number 3695)
- New coins found: 38
- COULD NOT SELL (practice) KATAKANA: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) DOOMSDAY: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) LENS: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) LOVEBENCH: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- WATCHING pixel: price is spiking (+11.54% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+317.11%), so it is probably too late; price is already 286% above its lowest recent level, so the bot does not chase it
- WATCHING pixel: price is spiking (+10.55% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+330.36%), so it is probably too late; price is already 313% above its lowest recent level, so the bot does not chase it
- WATCHING Donut: quality score 79.62/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is spiking (+13.92% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+154.99%), so it is probably too late;
- WATCHING DONUT: quality score 69.39/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is falling right now (-6.69% in the last 5 minutes); price already rose a lot in the last hour (+164.75%), so it is probably too late; price is already 143% 
- SKIPPED FOR NOW claudia: too little money in the pool (liquidity): $5,923, the bot needs at least $8,000
- SKIPPED FOR NOW VQX: too little money in the pool (liquidity): $7,386, the bot needs at least $8,000
- SKIPPED FOR NOW ragebait: too little money in the pool (liquidity): $7,140, the bot needs at least $8,000
- SKIPPED FOR NOW FLONK: too little trading in the last hour (volume): $127.88, the bot needs at least $2,000
- SKIPPED FOR NOW $BRHB: too little trading in the last hour (volume): $1,266, the bot needs at least $2,000
- SKIPPED FOR NOW SLEEPYKO: too few different buyers in the last hour: 15, the bot needs at least 20
- SKIPPED FOR NOW kit: quality score 59.81/100 is below the 65 needed to be watched
- REJECTED FOR GOOD DOOMSDAY: money in the pool (liquidity) is down 100% from its recent high

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for KATAKANA: a price far bigger than the money in the pool could support
- ignored an impossible-looking price for DOOMSDAY: 89 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for LENS: 63 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for LOVEBENCH: a price far bigger than the money in the pool could support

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
