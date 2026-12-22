# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-22 20:55 UTC. The bot has run 4999 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.4395. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$253.87**. You started with $1.00, so that is +25287.04%.
- The bot is holding **2 coins** right now (see "Coins held" below).
- 104 trades finished so far: **17 won, 87 lost**. Profit or loss locked in: $252.89.
- This run found **25 new coins** and made 14 decisions: 0 bought, 0 sold, 2 could not be sold (nobody will buy them), 6 on the watch list, 6 said no.
- The most common reasons for saying no: too little trading (volume) (2); too little money in the pool (liquidity) (2); quality score too low (2).
- **3 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $253.87 (+25287.04%)
- Cash: $253.87. The bot may spend $127.21 of it; $126.66 is kept back as a safety reserve.
- Coins held: 2. Coins sold completely: 104.
- Books check: start $1.00 plus locked-in result $252.89 should equal cash $253.87 plus $0.0242 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0236 at today's prices, about $0.0000 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $252.89
- Profit or loss only on paper (coins not sold yet): -$0.0242. This is not real profit until the coin is sold.
- Costs paid so far: $13.70 (platform fees $3.23, network fees $0.0553, price slippage $10.42)
- Trades won / lost: 17 / 87 (16% won)
- Average result per finished trade: +21015.57%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 79
- Best coin: READTWEET +503.03% (sold)
- Worst coin: ZELDA -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**NOT PROVEN: enough trades have finished, but 6 of the 7 checks failed. Do not use real money.**
- Net result after realistic costs: -$1.58 over 101 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.5348. Those extra fees alone cost $1.04, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.02 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0323. Average losing trade: -$0.0161
- Expectancy (average result per trade): -$0.0156 (-151.11% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -162.46%
- Per-trade Sharpe-like ratio: -2.60
- Biggest fall in value from finished trades: 157.5%
- Checks that must all pass before the strategy counts as proven:
  - passed: enough finished trades (101 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3462, win rate 0%
  - no-chase-v1: 79 trades, net -$1.23, win rate 1%

## Finished trades (newest first)
- 68 of 104 finished trades lost almost everything (the coin crashed or its pool was emptied).
- Grinch: bought with a quality score of 95.63/100 and $70,127 in the pool, held 7.3 hours. Result -100.00% (-$0.0118). Highest price reached: +26.73% against the buy price. How it ended: unable to sell for too long: proceeds would not cover the network fee
- 美绵绵: bought with a quality score of 96.25/100 and $96,677 in the pool, held 6.6 hours. Result -100.00% (-$0.0123). Highest price reached: +36.13% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- BUNK: bought with a quality score of 96.25/100 and $70,424 in the pool, held 7.0 hours. Result -100.00% (-$0.0126). Highest price reached: +23.19% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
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

## If this were real money
- Real trades pay extra network fees. Here that would add about $1.11, leaving $251.79 locked in.
- Each coin also needs a refundable deposit of about $0.1219 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- 美绵绵: price +6.06% since the buy, spent $0.0123, paper profit or loss -$0.0123, quality score 33.85/100 (selling is being retried) - 3rGtnbs5HugAMFi2b5jSDUgogYFsRs7fs8SEee5k6fke
- ZELDA: price +0.00% since the buy, spent $0.0120, paper profit or loss -$0.0120, quality score 33.85/100 (selling is being retried) - 9mvhM8AfUJjEskjaHxVfLdoDWySVGVcLR9k8eETZp1v2

## Watch list
6 coins on the watch list (passed the first checks, waiting for a good moment to buy). 14 more are still being checked.
- Trump Xmas: quality score 89.07/100. Why not bought yet: price is spiking (+13.79% in 5 minutes), and the bot does not chase sudden jumps - 47W5uVfYeNr92RfyCLvKZW3V82FHJ5jtguESAmkX88k7
- Gent: quality score 87.48/100. Why not bought yet: price is spiking (+23.18% in 5 minutes), and the bot does not chase sudden jumps - 4uTqfRZDA91p3mQ81eHUwoywA4RwG6EF7bKGxaxUiau3
- botbook: quality score 76.09/100. Why not bought yet: quality score 76.09/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - AepvqMLM2HudKS692g6S2tBgPFWJ3Che8cswf7vzRcKt
- Murley: quality score 75.33/100. Why not bought yet: quality score 75.33/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - Bsii1M3PXZvgh9y2JM6b8Xvo3opWn5L8hPXTxjZkGRw3
- SYRUP: quality score 66.75/100. Why not bought yet: quality score 66.75/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - R5cJa46bYHMYrX1uCapJoHths1Y5Pd1uDtxbYZSyrUp
- 밈코인: quality score 65.65/100. Why not bought yet: quality score 65.65/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - An697REsgZruFYh5t9MYq5gDm6AUB1dCaDCRugqgpfV5

## What happened this run (run number 4999)
- New coins found: 25
- COULD NOT SELL (practice) 美绵绵: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) ZELDA: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- WATCHING Murley: quality score 75.33/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%)
- WATCHING SYRUP: quality score 66.75/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is falling right now (-13.02% in the last 5 minutes); price is already 270% above its lowest recent level, so the bot does not chase it
- WATCHING 밈코인: quality score 65.65/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING Trump Xmas: price is spiking (+13.79% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+194.42%), so it is probably too late; price is already 179% above its lowest recent level, so the bot does not chase it
- WATCHING botbook: quality score 76.09/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price is spiking (+34.05% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+870.70%), so it is probably too late;
- WATCHING Gent: price is spiking (+23.18% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+118.03%), so it is probably too late; price is already 106% above its lowest recent level, so the bot does not chase it
- SKIPPED FOR NOW BUNNY: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW Bingus: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW 2027: too little money in the pool (liquidity): $7,515, the bot needs at least $8,000
- SKIPPED FOR NOW PUMP: too little money in the pool (liquidity): $7,209, the bot needs at least $8,000
- SKIPPED FOR NOW botbook: quality score 52.81/100 is below the 65 needed to be watched
- SKIPPED FOR NOW Trump Xmas: quality score 58.88/100 is below the 65 needed to be watched

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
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
