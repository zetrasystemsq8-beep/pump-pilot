# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-18 10:50 UTC. The bot has run 3709 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.7596. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$254.19**. You started with $1.00, so that is +25319.05%.
- The bot is holding **5 coins** right now (see "Coins held" below).
- 59 trades finished so far: **13 won, 46 lost**. Profit or loss locked in: $253.21.
- This run found **31 new coins** and made 21 decisions: 0 bought, 0 sold, 3 could not be sold (nobody will buy them), 9 on the watch list, 7 said no.
- The most common reasons for saying no: too little trading (volume) (5); too little money in the pool (liquidity) (1); a few wallets own too much (1).
- **4 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 56 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $254.19 (+25319.05%)
- Cash: $254.17. The bot may spend $127.51 of it; $126.66 is kept back as a safety reserve.
- Coins held: 5. Coins sold completely: 59.
- Books check: start $1.00 plus locked-in result $253.21 should equal cash $254.17 plus $0.0408 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0509 at today's prices, about $0.0197 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $253.21
- Profit or loss only on paper (coins not sold yet): -$0.0211. This is not real profit until the coin is sold.
- Costs paid so far: $13.66 (platform fees $3.22, network fees $0.0353, price slippage $10.40)
- Trades won / lost: 13 / 46 (22% won)
- Average result per finished trade: +37091.46%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 36
- Best coin: READTWEET +503.03% (sold)
- Worst coin: LOVEBENCH -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 56 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$0.8045 over 56 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.2227. Those extra fees alone cost $0.5818, which is why trades this small could never work with real money.
- Win rate: 2% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.04 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0331. Average losing trade: -$0.0152
- Expectancy (average result per trade): -$0.0144 (-147.61% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -167.27%
- Per-trade Sharpe-like ratio: -1.97
- Biggest fall in value from finished trades: 80.4%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (56 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3265, win rate 0%
  - no-chase-v1: 34 trades, net -$0.4780, win rate 3%

## Finished trades (newest first)
- 32 of 59 finished trades lost almost everything (the coin crashed or its pool was emptied).
- KATAKANA: bought with a quality score of 86.36/100 and $26,620 in the pool, held 7.4 hours. Result -33.06% (-$0.0033). Highest price reached: +60.49% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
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

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.7065, leaving $252.51 locked in.
- Each coin also needs a refundable deposit of about $0.1130 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- DOOMSDAY: price +19.41% since the buy, spent $0.0110, paper profit or loss -$0.0110, quality score 33.8/100 (selling is being retried) - 9YbzCTCRqLJ2CAR9pAmjVVbkTcNgF4hFc92Cp2d4eeLE
- LENS: price +64.10% since the buy, spent $0.0053, paper profit or loss -$0.0053, quality score 27.85/100 (selling is being retried) - 7kmbkStkcxNRYfgWguwyYiAHtuM2mmcEXUJGUfCZcWMK
- LOVEBENCH: price +18.65% since the buy, spent $0.0083, paper profit or loss -$0.0083, quality score 26.35/100 (selling is being retried) - Dx52tCDrEFkduGjXa1Vrn6wLYyAXmrAckz9BCPwjvwzy
- SECRETWAR: price +78.86% since the buy, spent $0.0067, paper profit or loss $0.0040, quality score 93.23/100 - Nbk2rMBq3eriwNJh7K31K4iHkBfZ9a8sWtAFFENyTyz
- CatFi: price +8.45% since the buy, spent $0.0095, paper profit or loss -$0.0005, quality score 90.56/100 - EmNVCspewXYMkC6xAUcRu6gL5VQotMUQRcnSVvj3WNsJ

## Watch list
9 coins on the watch list (passed the first checks, waiting for a good moment to buy). 10 more are still being checked.
- 绵绵羊: quality score 96.5/100. Why not bought yet: price is spiking (+16.58% in 5 minutes), and the bot does not chase sudden jumps - 5YMvqHu8qUmH65XeDqTQ7fwkFaxNUQPGEuvnduyZpeUr
- $SUSDUCK: quality score 94.41/100. Why not bought yet: price is spiking (+20.23% in 5 minutes), and the bot does not chase sudden jumps - HqWMFnE5Dzucy9CfYixW8adZoeefPPiRz5yDY3wBFfEX
- ETCHY: quality score 93.1/100. Why not bought yet: price already rose a lot in the last hour (+105.25%), so it is probably too late - HsWEH3T37xqncQSG8wVB2z2RiRh1DJXn1roAVFLMFVrN
- baton: quality score 92.78/100. Why not bought yet: price is spiking (+22.17% in 5 minutes), and the bot does not chase sudden jumps - DqySWxhNKjzt14Dh5HZszrqQMNktp6rDf1z493Y8EYvj
- CatFi: quality score 92.53/100. Why not bought yet: price is falling right now (-100.00% in the last 5 minutes) - DeEMQqitFmGoFHrLDUz9rzJ3AkgQJ22TukmYHvrLVwcX
- ARUNIKA: quality score 92.21/100. Why not bought yet: price is spiking (+14.61% in 5 minutes), and the bot does not chase sudden jumps - Askzar5cngyRVpJGBkN8jQ8HrMpRuFjLQbrbJXg7rir8
- $SUSDUCK: quality score 90.06/100. Why not bought yet: price is spiking (+16.60% in 5 minutes), and the bot does not chase sudden jumps - 912e8TD4G2FdYb5zDfpvgF8zaJAf76ndQemH6gZmLaX6
- Meme: quality score 83.47/100. Why not bought yet: missing safety facts: the creator's share - BM3nMamCNXWQTSMxecdTW4EU1itjZncxe2GHQNNE78Sn
- PEERSWAP: quality score 75.91/100. Why not bought yet: quality score 75.91/100 (a buy needs 80+ and at least 85% of the data visible; it can see 93%) - 2RyufpHpe6XYU93a2eqzwkoCsc8RshSWtKoFRXD6ETCH

## What happened this run (run number 3709)
- New coins found: 31
- COULD NOT SELL (practice) DOOMSDAY: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) LENS: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) LOVEBENCH: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- HOLDING SECRETWAR: keeping it: +78.86% since the buy, quality score 93.23/100
- HOLDING CatFi: keeping it: +8.45% since the buy, quality score 90.56/100
- WATCHING CatFi: price is falling right now (-100.00% in the last 5 minutes); price has been weak over the last hour (-100.00%)
- WATCHING ARUNIKA: price is spiking (+14.61% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+287.88%), so it is probably too late; price is already 257% above its lowest recent level, so the bot does not chase it
- WATCHING baton: price is spiking (+22.17% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+405.12%), so it is probably too late; price jumped since the last check; price is already 393% above its lowest recent level, so the b
- WATCHING ETCHY: price already rose a lot in the last hour (+105.25%), so it is probably too late; price is already 81% above its lowest recent level, so the bot does not chase it
- WATCHING PEERSWAP: quality score 75.91/100 (a buy needs 80+ and at least 85% of the data visible; it can see 93%); missing safety facts: the creator's share; price is falling right now (-18.95% in the last 5 minutes)
- WATCHING $SUSDUCK: price is spiking (+20.23% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+123.75%), so it is probably too late; price is already 126% above its lowest recent level, so the bot does not chase it
- WATCHING $SUSDUCK: price is spiking (+16.60% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+122.69%), so it is probably too late; price is already 110% above its lowest recent level, so the bot does not chase it
- WATCHING 绵绵羊: price is spiking (+16.58% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+87.33%), so it is probably too late; price is already 85% above its lowest recent level, so the bot does not chase it
- WATCHING Meme: missing safety facts: the creator's share; price already rose a lot in the last hour (+66.47%), so it is probably too late; price is already 51% above its lowest recent level, so the bot does not chase it
- SKIPPED FOR NOW FLONK: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW $BRHB: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW SLEEPYKO: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW INUX: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW OTTER: too little trading in the last hour (volume): $0.0000, the bot needs at least $2,000
- SKIPPED FOR NOW AI: too little money in the pool (liquidity): $4,312, the bot needs at least $8,000
- REJECTED FOR GOOD PEERSWAP: 10 wallets hold 83.0% of all coins (limit 45%); one wallet holds 81.4% of all coins (limit 15%)

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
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
