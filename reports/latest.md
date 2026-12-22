# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-22 18:30 UTC. The bot has run 4970 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.4395. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$253.87**. You started with $1.00, so that is +25287.04%.
- The bot is holding **5 coins** right now (see "Coins held" below).
- 101 trades finished so far: **17 won, 84 lost**. Profit or loss locked in: $252.93.
- This run found **17 new coins** and made 16 decisions: 0 bought, 0 sold, 5 could not be sold (nobody will buy them), 5 on the watch list, 6 said no.
- The most common reasons for saying no: quality score too low (4); too little trading (volume) (1); a few wallets own too much (1).
- **5 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 98 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $253.87 (+25287.04%)
- Cash: $253.87. The bot may spend $127.21 of it; $126.66 is kept back as a safety reserve.
- Coins held: 5. Coins sold completely: 101.
- Books check: start $1.00 plus locked-in result $252.93 should equal cash $253.87 plus $0.0609 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0506 at today's prices, about $0.0000 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $252.93
- Profit or loss only on paper (coins not sold yet): -$0.0609. This is not real profit until the coin is sold.
- Costs paid so far: $13.70 (platform fees $3.23, network fees $0.0553, price slippage $10.42)
- Trades won / lost: 17 / 84 (17% won)
- Average result per finished trade: +21642.76%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 79
- Best coin: READTWEET +503.03% (sold)
- Worst coin: ZELDA -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 98 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$1.48 over 98 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.4981. Those extra fees alone cost $0.9809, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.02 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0327. Average losing trade: -$0.0156
- Expectancy (average result per trade): -$0.0151 (-146.98% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -158.63%
- Per-trade Sharpe-like ratio: -2.50
- Biggest fall in value from finished trades: 147.9%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (98 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3353, win rate 0%
  - no-chase-v1: 76 trades, net -$1.14, win rate 1%

## Finished trades (newest first)
- 65 of 101 finished trades lost almost everything (the coin crashed or its pool was emptied).
- Grinch: bought with a quality score of 96.24/100 and $67,924 in the pool, held 21 minutes. Result -9.16% (-$0.0011). Highest price reached: +2.67% against the buy price. How it ended: money in the pool (liquidity) fell 100%, so the bot is getting out
- 王甜心: bought with a quality score of 96.25/100 and $97,597 in the pool, held 6.8 hours. Result -27.18% (-$0.0035). Highest price reached: +91.44% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- 美绵绵: bought with a quality score of 96.25/100 and $128,027 in the pool, held 6.1 hours. Result -100.00% (-$0.0126). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- CATEXE: bought with a quality score of 90.25/100 and $154,019 in the pool, held 9.8 hours. Result -32.49% (-$0.0037). Highest price reached: +82.41% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Pilly: bought with a quality score of 91.67/100 and $76,990 in the pool, held 2.9 hours. Result +52.85% ($0.0057). Highest price reached: +144.14% against the buy price. How it ended: trailing stop: the price fell 27.6% from its highest point since the buy
- 善绵绵: bought with a quality score of 96.25/100 and $71,758 in the pool, held 45 minutes. Result -11.77% (-$0.0015). Highest price reached: +0.00% against the buy price. How it ended: money in the pool (liquidity) fell 100%, so the bot is getting out
- Pilly: bought with a quality score of 96.25/100 and $74,717 in the pool, held 10 minutes. Result -9.00% (-$0.0012). Highest price reached: +0.00% against the buy price. How it ended: money in the pool (liquidity) fell 100%, so the bot is getting out
- CCM: bought with a quality score of 96.25/100 and $110,656 in the pool, held 7.6 hours. Result -30.27% (-$0.0031). Highest price reached: +133.90% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- FatBird: bought with a quality score of 84.25/100 and $173,608 in the pool, held 8.7 hours. Result -100.00% (-$0.0078). Highest price reached: +43.84% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- MIRIN: bought with a quality score of 87.68/100 and $28,246 in the pool, held 6.9 hours. Result -32.74% (-$0.0027). Highest price reached: +105.84% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- YOK: bought with a quality score of 87.97/100 and $28,079 in the pool, held 6.3 hours. Result -100.00% (-$0.0081). Highest price reached: +0.00% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Timothée: bought with a quality score of 96.25/100 and $74,004 in the pool, held 6.3 hours. Result -100.00% (-$0.0113). Highest price reached: +3.34% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- USFF: bought with a quality score of 95.68/100 and $73,044 in the pool, held 6.8 hours. Result -100.00% (-$0.0119). Highest price reached: +16.74% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Cheese: bought with a quality score of 97.12/100 and $55,125 in the pool, held 8.5 hours. Result -1.23% (-$0.0002). Highest price reached: +49.53% against the buy price. How it ended: trailing stop: the price fell 25.8% from its highest point since the buy
- Quant: bought with a quality score of 90.25/100 and $77,551 in the pool, held 6.3 hours. Result -100.00% (-$0.0099). Highest price reached: +8.66% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $1.11, leaving $251.83 locked in.
- Each coin also needs a refundable deposit of about $0.1170 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- BUNK: price -8.41% since the buy, spent $0.0126, paper profit or loss -$0.0126, quality score 29.97/100 (selling is being retried) - 12D8WGfyD39y9eQzZE7d7wEuojXiKt5iXvFCdNPUGMkT
- 美绵绵: price +36.13% since the buy, spent $0.0123, paper profit or loss -$0.0123, quality score 33.85/100 (selling is being retried) - 6L5cWGTUSRJxTDiZKxgSmaiurf6muQ456zUWcebZW7Qf
- Grinch: price -99.98% since the buy, spent $0.0118, paper profit or loss -$0.0118, quality score 55.1/100 (selling is being retried) - ApXdsDmutU2LmpEFLP2HmXxzkqQAoYk4jftmtpaoc7E
- 美绵绵: price +6.06% since the buy, spent $0.0123, paper profit or loss -$0.0123, quality score 33.85/100 (selling is being retried) - 3rGtnbs5HugAMFi2b5jSDUgogYFsRs7fs8SEee5k6fke
- ZELDA: price +0.00% since the buy, spent $0.0120, paper profit or loss -$0.0120, quality score 33.85/100 (selling is being retried) - 9mvhM8AfUJjEskjaHxVfLdoDWySVGVcLR9k8eETZp1v2

## Watch list
5 coins on the watch list (passed the first checks, waiting for a good moment to buy). 14 more are still being checked.
- Murley: quality score 95.33/100. Why not bought yet: price already rose a lot in the last hour (+96.82%), so it is probably too late - FpZR85zvJETDqhvV2DhvuXECaCuSajHQNphRDxqcmbJe
- Murley: quality score 88.99/100. Why not bought yet: price is falling right now (-6.16% in the last 5 minutes) - Bsii1M3PXZvgh9y2JM6b8Xvo3opWn5L8hPXTxjZkGRw3
- ADA: quality score 74.14/100. Why not bought yet: quality score 74.14/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - E98NAMb2uTzzxR2u6LxUhnLWBHj5B77398qCiH8kGqMx
- GRINCH: quality score 70.85/100. Why not bought yet: quality score 70.85/100 (a buy needs 80+ and at least 85% of the data visible; it can see 96%) - 6n6cTtJYF2o3PfhQhZ1gwLJvvq3NgLVWkZNphupypump
- USERZERO: quality score 69.92/100. Why not bought yet: quality score 69.92/100 (a buy needs 80+ and at least 85% of the data visible; it can see 96%) - 5zqj7o6umSxDA5DK9UZGed66W63hgtwMEVGNM8Ykpump

## What happened this run (run number 4970)
- New coins found: 17
- COULD NOT SELL (practice) BUNK: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) 美绵绵: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) Grinch: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (proceeds would not cover the network fee), so the bot keeps trying
- COULD NOT SELL (practice) 美绵绵: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) ZELDA: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- WATCHING USERZERO: quality score 69.92/100 (a buy needs 80+ and at least 85% of the data visible; it can see 96%); price is falling right now (-7.40% in the last 5 minutes); price has been weak over the last hour (-33.45%)
- WATCHING GRINCH: quality score 70.85/100 (a buy needs 80+ and at least 85% of the data visible; it can see 96%); price is falling right now (-9.76% in the last 5 minutes)
- WATCHING Murley: price is falling right now (-6.16% in the last 5 minutes); price already rose a lot in the last hour (+64.04%), so it is probably too late; price is already 60% above its lowest recent level, so the bot does not chase it
- WATCHING Murley: price already rose a lot in the last hour (+96.82%), so it is probably too late; price is already 88% above its lowest recent level, so the bot does not chase it
- WATCHING ADA: quality score 74.14/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is already 48% abo
- SKIPPED FOR NOW Binki: too little trading in the last hour (volume): $74.45, the bot needs at least $2,000
- SKIPPED FOR NOW OTTER: quality score 52.76/100 is below the 65 needed to be watched
- SKIPPED FOR NOW KIN: quality score 43.05/100 is below the 65 needed to be watched
- SKIPPED FOR NOW AI: quality score 51.5/100 is below the 65 needed to be watched
- SKIPPED FOR NOW PS2: quality score 48.48/100 is below the 65 needed to be watched
- REJECTED FOR GOOD FARTCAKE: 10 wallets hold 93.5% of all coins (limit 45%); one wallet holds 24.7% of all coins (limit 15%)

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for BUNK: a price far bigger than the money in the pool could support
- ignored an impossible-looking price for 美绵绵: 86 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for 美绵绵: 97 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for ZELDA: 103 times the price one check earlier; a price far bigger than the money in the pool could support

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
