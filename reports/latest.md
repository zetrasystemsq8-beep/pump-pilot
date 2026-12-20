# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-20 09:30 UTC. The bot has run 4276 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.6115. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$254.04**. You started with $1.00, so that is +25304.24%.
- The bot is holding **6 coins** right now (see "Coins held" below).
- 73 trades finished so far: **13 won, 60 lost**. Profit or loss locked in: $253.10.
- This run found **35 new coins** and made 19 decisions: 0 bought, 1 sold, 5 could not be sold (nobody will buy them), 6 on the watch list, 7 said no.
- The most common reasons for saying no: too little trading (volume) (6); a few wallets own too much (1).
- **4 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 70 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $254.04 (+25304.24%)
- Cash: $254.04. The bot may spend $127.37 of it; $126.66 is kept back as a safety reserve.
- Coins held: 6. Coins sold completely: 73.
- Books check: start $1.00 plus locked-in result $253.10 should equal cash $254.04 plus $0.0628 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0426 at today's prices, about $0.0058 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $253.10
- Profit or loss only on paper (coins not sold yet): -$0.0569. This is not real profit until the coin is sold.
- Costs paid so far: $13.67 (platform fees $3.22, network fees $0.0418, price slippage $10.41)
- Trades won / lost: 13 / 60 (18% won)
- Average result per finished trade: +29964.40%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 53
- Best coin: READTWEET +503.03% (sold)
- Worst coin: ABF -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 70 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$1.08 over 70 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.3321. Those extra fees alone cost $0.7472, which is why trades this small could never work with real money.
- Win rate: 1% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.03 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0323. Average losing trade: -$0.0161
- Expectancy (average result per trade): -$0.0154 (-154.69% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -170.57%
- Per-trade Sharpe-like ratio: -2.28
- Biggest fall in value from finished trades: 107.9%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (70 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3462, win rate 0%
  - no-chase-v1: 48 trades, net -$0.7332, win rate 2%

## Finished trades (newest first)
- 45 of 73 finished trades lost almost everything (the coin crashed or its pool was emptied).
- CIF: bought with a quality score of 89.96/100 and $33,245 in the pool, held 6.8 hours. Result -22.15% (-$0.0025). Highest price reached: +137.81% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SuperGeorg: bought with a quality score of 89.31/100 and $140,910 in the pool, held 8.6 hours. Result -35.00% (-$0.0036). Highest price reached: +62.78% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- LIPLIGHT: bought with a quality score of 91.38/100 and $30,825 in the pool, held 7.2 hours. Result -100.00% (-$0.0110). Highest price reached: +421.64% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- three: bought with a quality score of 89.13/100 and $77,052 in the pool, held 6.2 hours. Result -100.00% (-$0.0105). Highest price reached: +3.33% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- WAJ: bought with a quality score of 95.74/100 and $39,270 in the pool, held 6.3 hours. Result -100.00% (-$0.0128). Highest price reached: +496.56% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- TRD: bought with a quality score of 89.52/100 and $73,856 in the pool, held 7.1 hours. Result -100.00% (-$0.0111). Highest price reached: +25.69% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- tip: bought with a quality score of 83.67/100 and $39,322 in the pool, held 10 minutes. Result -37.75% (-$0.0036). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 27.2% below the buy price
- Friday: bought with a quality score of 100/100 and $119,468 in the pool, held 6.9 hours. Result -32.99% (-$0.0044). Highest price reached: +64.15% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- AGE: bought with a quality score of 99.34/100 and $122,545 in the pool, held 7.1 hours. Result -100.00% (-$0.0132). Highest price reached: +27.62% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- SECRETWAR: bought with a quality score of 100/100 and $104,779 in the pool, held 7.5 hours. Result -32.60% (-$0.0043). Highest price reached: +118.39% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- CatFi: bought with a quality score of 89.3/100 and $25,269 in the pool, held 6.6 hours. Result -100.00% (-$0.0095). Highest price reached: +31.75% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- LENS: bought with a quality score of 90.25/100 and $123,838 in the pool, held 9.1 hours. Result -34.26% (-$0.0037). Highest price reached: +64.10% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- LOVEBENCH: bought with a quality score of 82.87/100 and $23,429 in the pool, held 6.8 hours. Result -100.00% (-$0.0083). Highest price reached: +35.70% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- DOOMSDAY: bought with a quality score of 90.25/100 and $88,066 in the pool, held 6.7 hours. Result -100.00% (-$0.0110). Highest price reached: +19.41% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- KATAKANA: bought with a quality score of 86.36/100 and $26,620 in the pool, held 7.4 hours. Result -33.06% (-$0.0033). Highest price reached: +60.49% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.8369, leaving $252.26 locked in.
- Each coin also needs a refundable deposit of about $0.1219 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- SCHRO: price -12.24% since the buy, spent $0.0129, paper profit or loss -$0.0129, quality score 33.03/100 (selling is being retried) - GxofSnk7T3HBaDrdG4BZXNTGEghUE5WnX831sBbEJf5
- USPR: price -99.75% since the buy, spent $0.0127, paper profit or loss -$0.0127, quality score 34.11/100 (selling is being retried) - 6mwbj6m4y5BfTiwrAeVpkVND3JiPep7k24kVr8hHMiVi
- INSTAR: price -99.93% since the buy, spent $0.0104, paper profit or loss -$0.0104, quality score 22.6/100 (selling is being retried) - CGKUX6swfeJZvMSzEemAYgb7dreFdcKfRRXXP2LbB2g
- RENTR: price +20.84% since the buy, spent $0.0123, paper profit or loss -$0.0123, quality score 42/100 (selling is being retried) - NMKUdouurchggZ2BvjSMQR9Euw6bFVgv19xGkxKpi1L
- ABF: price +16.30% since the buy, spent $0.0103, paper profit or loss -$0.0103, quality score 59.89/100 (selling is being retried) - 4VxtXB68ewEWUj4N7wbMFU6UdkHx7vxAM3qpYB679JHp
- LOLCOIN: price +67.39% since the buy, spent $0.0041, paper profit or loss $0.0018, quality score 88.16/100 - 5t9RKRC3mHtkMENX8sfHaWyfjuxVwTzjFjknSPtNrhug

## Watch list
6 coins on the watch list (passed the first checks, waiting for a good moment to buy). 13 more are still being checked.
- POOP: quality score 95.51/100. Why not bought yet: price already rose a lot in the last hour (+89.45%), so it is probably too late - B463kLZWWimfCqDtH2pa9v5G8Sqvb292nWWgrX99j8Vk
- DECLAUDE: quality score 90.42/100. Why not bought yet: price is spiking (+10.07% in 5 minutes), and the bot does not chase sudden jumps - 7M7svn9yiArK2NCZuo9BeZGz66rm5dCGJzTtTXydMdmN
- RENTR: quality score 87.96/100. Why not bought yet: price is spiking (+12.29% in 5 minutes), and the bot does not chase sudden jumps - BJs6MuXRHErvLSMaj1hskXr7E6w7VKGZrgk2e52EDBoi
- NVIDIA: quality score 77.33/100. Why not bought yet: quality score 77.33/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - GFedCAnNhd7B5S5BodWV6hiRSNLLhnjLqFk9ZbACLkxL
- RENTR: quality score 73.62/100. Why not bought yet: quality score 73.62/100 (a buy needs 80+ and at least 85% of the data visible; it can see 84%) - CS2U9qfvKxwQZxXcSzoiLXid1Ugt86tgu7jBiYn96kry
- CSM: quality score 66.42/100. Why not bought yet: quality score 66.42/100 (a buy needs 80+ and at least 85% of the data visible; it can see 84%) - 5HpJUMHPQdTHv7mwKtwBtECVVyxvQtE6V4FvHtUWpump

## What happened this run (run number 4276)
- New coins found: 35
- SOLD (practice) LOLCOIN: take-profit level 1: the price is +67.39% above the buy price, so part is sold to lock in the gain
- COULD NOT SELL (practice) SCHRO: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) USPR: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) INSTAR: stop-loss: the price fell 99.9% below the buy price. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) RENTR: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) ABF: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- WATCHING POOP: price already rose a lot in the last hour (+89.45%), so it is probably too late; price is already 935% above its lowest recent level, so the bot does not chase it
- WATCHING RENTR: price is spiking (+12.29% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+145.61%), so it is probably too late; price is already 849% above its lowest recent level, so the bot does not chase it
- WATCHING DECLAUDE: price is spiking (+10.07% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+91.38%), so it is probably too late; price is already 79% above its lowest recent level, so the bot does not chase it
- WATCHING RENTR: quality score 73.62/100 (a buy needs 80+ and at least 85% of the data visible; it can see 84%); missing safety facts: share held by the top 10 wallets; price is spiking (+27.17% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot i
- WATCHING NVIDIA: quality score 77.33/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); price already rose a lot in the last hour (+168.35%), so it is probably too late; price is already 171% above its lowest recent level, so the bot does not chase it
- WATCHING CSM: quality score 66.42/100 (a buy needs 80+ and at least 85% of the data visible; it can see 84%); missing safety facts: share held by the top 10 wallets
- SKIPPED FOR NOW SAMU: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW SAMU: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW ZENITH: too little trading in the last hour (volume): $0.4959, the bot needs at least $2,000
- SKIPPED FOR NOW GLU: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW $MFRG: too little trading in the last hour (volume): $9.91, the bot needs at least $2,000
- SKIPPED FOR NOW GIT: too little trading in the last hour (volume): $1,366, the bot needs at least $2,000
- REJECTED FOR GOOD Z3R0: 10 wallets hold 90.3% of all coins (limit 45%); one wallet holds 80.0% of all coins (limit 15%)

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for INSTAR: 1,743 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for RENTR: 9,114 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for ABF: 7,525 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support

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
