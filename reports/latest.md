# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-17 09:20 UTC. The bot has run 3398 times so far.

## WARNING: some profits look fake
- 3 finished trades show gains that are impossible (G20 +980920.56%, DOOMSDAY +836046.42%, WEIGHTS +373590.32%), worth $253.43 on paper. They came from bad prices in the data feeds, so they are **not counted** in the scorecard or in "best coin".
- Without them, the pretend money would be about $0.7907. The big total above still includes them because the old history is never rewritten.
- From now on the bot ignores impossible prices for coins it holds.

## In plain words
- Your pretend money is **$254.22**. You started with $1.00, so that is +25322.15%.
- The bot is holding **10 coins** right now (see "Coins held" below).
- 47 trades finished so far: **13 won, 34 lost**. Profit or loss locked in: $253.30.
- This run found **22 new coins** and made 22 decisions: 0 bought, 0 sold, 10 could not be sold (nobody will buy them), 9 on the watch list, 3 said no.
- The most common reasons for saying no: a few wallets own too much (1); quality score too low (1); too little money in the pool (liquidity) (1).
- **9 problems reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 44 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $254.22 (+25322.15%)
- Cash: $254.22. The bot may spend $127.56 of it; $126.66 is kept back as a safety reserve.
- Coins held: 10. Coins sold completely: 47.
- Books check: start $1.00 plus locked-in result $253.30 should equal cash $254.22 plus $0.0819 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0716 at today's prices, about $0.0000 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): $253.30
- Profit or loss only on paper (coins not sold yet): -$0.0819. This is not real profit until the coin is sold.
- Costs paid so far: $13.65 (platform fees $3.22, network fees $0.0325, price slippage $10.40)
- Trades won / lost: 13 / 34 (28% won)
- Average result per finished trade: +46581.44%
- Biggest fall from the highest value: 10.34%
- Trades that failed to go through: 31
- Best coin: READTWEET +503.03% (sold)
- Worst coin: TOYS -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 44 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$0.6347 over 44 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.1327. Those extra fees alone cost $0.5019, which is why trades this small could never work with real money.
- Win rate: 2% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.05 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: $0.0329. Average losing trade: -$0.0155
- Expectancy (average result per trade): -$0.0144 (-148.76% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -173.76%
- Per-trade Sharpe-like ratio: -1.76
- Biggest fall in value from finished trades: 63.5%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (44 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3309, win rate 0%
  - no-chase-v1: 22 trades, net -$0.3037, win rate 5%

## Finished trades (newest first)
- 20 of 47 finished trades lost almost everything (the coin crashed or its pool was emptied).
- USQR: bought with a quality score of 88.38/100 and $94,331 in the pool, held 7.0 hours. Result -100.00% (-$0.0103). Highest price reached: +25.55% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- MSANTA: bought with a quality score of 100/100 and $73,934 in the pool, held 7.4 hours. Result -100.00% (-$0.0144). Highest price reached: +44.58% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- READTWEET: bought with a quality score of 86.42/100 and $27,584 in the pool, held 45 minutes. Result +503.03% ($0.0442). Highest price reached: +556.86% against the buy price. How it ended: take-profit: the price is +556.86% above the buy price, so everything is sold
- ORDILINK: bought with a quality score of 80.72/100 and $54,699 in the pool, held 7.5 hours. Result -100.00% (-$0.0085). Highest price reached: +2.68% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- QBTC: bought with a quality score of 91.49/100 and $56,326 in the pool, held 2.1 hours. Result -38.11% (-$0.0045). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 29.0% below the buy price
- Zach: bought with a quality score of 85.44/100 and $31,745 in the pool, held 2.7 hours. Result -100.00% (-$0.0097). Highest price reached: +2.99% against the buy price. The pool was emptied. How it ended: stop-loss: the price fell 99.3% below the buy price; remaining value below the network fee
- SKYNET: bought with a quality score of 94/100 and $82,394 in the pool, held 6.3 hours. Result -100.00% (-$0.0123). Highest price reached: +976208.45% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- WEIGHTS: bought with a quality score of 90.25/100 and $79,533 in the pool, held 8.3 hours. Result +373590.32% ($40.95). Highest price reached: +1814233193.27% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- HAMX: bought with a quality score of 82.86/100 and $30,432 in the pool, held 45 minutes. Result -38.57% (-$0.0035). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 29.4% below the buy price
- UGR: bought with a quality score of 92.21/100 and $1,499,617 in the pool, held 22.9 hours. Result +40.92% ($0.0049). Highest price reached: +380.36% against the buy price. How it ended: stop-loss: the price fell 43.5% below the buy price
- DOOMSDAY: bought with a quality score of 96.25/100 and $90,979 in the pool, held 35 minutes. Result +836046.42% ($105.30). Highest price reached: +921738.33% against the buy price. How it ended: take-profit: the price is +921738.33% above the buy price, so everything is sold
- G20: bought with a quality score of 90.94/100 and $77,455 in the pool, held 56 minutes. Result +980920.56% ($107.18). Highest price reached: +1062455.77% against the buy price. How it ended: take-profit: the price is +1062455.77% above the buy price, so everything is sold
- SI: bought with a quality score of 88.32/100 and $23,185 in the pool, held 70 minutes. Result -40.14% (-$0.0040). Highest price reached: +25.56% against the buy price. How it ended: stop-loss: the price fell 30.6% below the buy price
- OSCAR: bought with a quality score of 80.09/100 and $23,590 in the pool, held 20 minutes. Result -100.00% (-$0.0083). Highest price reached: +24.54% against the buy price. The pool was emptied. How it ended: stop-loss: the price fell 98.3% below the buy price; remaining value below the network fee
- Hamunigiri: bought with a quality score of 86.2/100 and $23,074 in the pool, held 35 minutes. Result +70.73% ($0.0069). Highest price reached: +154.92% against the buy price. How it ended: trailing stop: the price fell 46.1% from its highest point since the buy

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.6509, leaving $252.65 locked in.
- Each coin also needs a refundable deposit of about $0.1150 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $126.66. Protected reserve: $76.00. Running costs: $50.67.

## Coins held right now
- Optimus: price -13.22% since the buy, spent $0.0064, paper profit or loss -$0.0064, quality score 34.33/100 (selling is being retried) - Eu5M91QVi13iFKue3mW9LugygZwan6VJr9i3YsWUKJDk
- MCU: price +0.00% since the buy, spent $0.0090, paper profit or loss -$0.0090, quality score 37.47/100 (selling is being retried) - nti5rQLTGsoxTLGzQq4eyvBFZ8bGxX12yFYQbuMpump
- Anthropic: price +12.58% since the buy, spent $0.0119, paper profit or loss -$0.0119, quality score 33.84/100 (selling is being retried) - EAXKiCiqtxZU7qwWKWU2RRLssJmL5fmVzviixyNtRzeB
- FISH: price +88.58% since the buy, spent $0.0057, paper profit or loss -$0.0057, quality score 34.18/100 (selling is being retried) - 8bRzZwnuWiFcCSW3eQeaE1rVNmh8Jm1bLp7XtwhJbSHf
- POICHONK: price +9.30% since the buy, spent $0.0087, paper profit or loss -$0.0087, quality score 30.1/100 (selling is being retried) - FSvw6UnKJD2rZhLoBNdqkAKQJMGwLsU47btBHYdM9H8J
- POICHONK: price +4.88% since the buy, spent $0.0099, paper profit or loss -$0.0099, quality score 24.68/100 (selling is being retried) - KbNbzXS7uGQsV9jdwkpLcvpbnXskSQrJAGZyB24bSzq
- Meme: price -100.00% since the buy, spent $0.0082, paper profit or loss -$0.0082, quality score 27.19/100 (selling is being retried) - BxZzFbB3oGDknyB27GMdAd9kX5wsfh4uwMZJYnURP19n
- TOYS: price -99.95% since the buy, spent $0.0093, paper profit or loss -$0.0093, quality score 15.1/100 (selling is being retried) - 1qXLQsFtcYArKenSiZ4vUkdH3AvnRRhr4v6h5YKTzAq
- TOYS: price +5.38% since the buy, spent $0.0075, paper profit or loss -$0.0075, quality score 26.35/100 (selling is being retried) - Fu3p9RBrR4qicMDqv2iNLo5PLVAgvqmZLnEqNoP1wBp8
- Kuminga: price +82.47% since the buy, spent $0.0052, paper profit or loss -$0.0052, quality score 33.85/100 (selling is being retried) - 2zGAyjeUYjf2AF5N9sviXQbqmaVNT8H5SYfqsA5E7g5z

## Watch list
9 coins on the watch list (passed the first checks, waiting for a good moment to buy). 10 more are still being checked.
- SKYNET: quality score 92.04/100. Why not bought yet: price is falling right now (-6.55% in the last 5 minutes) - 7qoBrMCej7np4uD71XJcXANagjNJ6M1ZpZagsUbYJUNf
- QPANIC: quality score 91.83/100. Why not bought yet: price is spiking (+14.47% in 5 minutes), and the bot does not chase sudden jumps - 3ifQEDH79ZiszJiuEi7zwG9qNBH5UpCTDT64S7J48SST
- ORDILINK: quality score 89.08/100. Why not bought yet: the information on who owns the coin is too old - 8CoKFA8u8A6jdvtBx9TmfUkHQBrSZtimGR973FAEVLGJ
- Jesus: quality score 88.08/100. Why not bought yet: the information on who owns the coin is too old - 2srU1SnF6LedEYC2EuMPr8vZfHUfD8JtzHXDP2jET4mw
- CATE: quality score 86.18/100. Why not bought yet: the information on who owns the coin is too old - 8QoHNwtTShkSWq2oKJVGT8J65vBbXXSiPn13U9jJdsaz
- AI: quality score 85.79/100. Why not bought yet: price is spiking (+24.25% in 5 minutes), and the bot does not chase sudden jumps - 6Y5LMiSDQ5oUhvuRqwVXohFcksRE8xMQAGNdMqEup9oh
- XmasDragon: quality score 83.33/100. Why not bought yet: price is spiking (+27.56% in 5 minutes), and the bot does not chase sudden jumps - 6G12HuubxzKsYnFEZa1eqZUbyJw7YpVeZgXrcjQcnX1A
- swarmed: quality score 76.01/100. Why not bought yet: quality score 76.01/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%) - 7djhtYVgePzP1rvZneNZa2PGHu61eKNLqvrgPCyofj4D
- FOLIO: quality score 67.39/100. Why not bought yet: quality score 67.39/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - D8tEB5c86xJAJdhaSgsTrtoxrVT7wQSw55Go4vapump

## What happened this run (run number 3398)
- New coins found: 22
- COULD NOT SELL (practice) Optimus: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) MCU: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) Anthropic: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) FISH: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) POICHONK: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) POICHONK: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) Meme: stop-loss: the price fell 97.6% below the buy price. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) TOYS: stop-loss: the price fell 99.9% below the buy price. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) TOYS: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- COULD NOT SELL (practice) Kuminga: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- WATCHING CATE: the information on who owns the coin is too old; price is already 84% above its lowest recent level, so the bot does not chase it
- WATCHING ORDILINK: the information on who owns the coin is too old; price already rose a lot in the last hour (+61.15%), so it is probably too late; price is already 207% above its lowest recent level, so the bot does not chase it
- WATCHING Jesus: the information on who owns the coin is too old; price already rose a lot in the last hour (+78.68%), so it is probably too late; price is already 250% above its lowest recent level, so the bot does not chase it
- WATCHING swarmed: quality score 76.01/100 (a buy needs 80+ and at least 85% of the data visible; it can see 100%); the information on who owns the coin is too old; price already rose a lot in the last hour (+292.68%), so it is probably too late; price is already 434% above its 
- WATCHING SKYNET: price is falling right now (-6.55% in the last 5 minutes); price already rose a lot in the last hour (+118.89%), so it is probably too late; price is already 109% above its lowest recent level, so the bot does not chase it
- WATCHING XmasDragon: price is spiking (+27.56% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+516.61%), so it is probably too late; price is already 401% above its lowest recent level, so the bot does not chase it
- WATCHING QPANIC: price is spiking (+14.47% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+127.62%), so it is probably too late; price is already 116% above its lowest recent level, so the bot does not chase it
- WATCHING AI: price is spiking (+24.25% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last hour (+82.13%), so it is probably too late; price is already 73% above its lowest recent level, so the bot does not chase it
- WATCHING FOLIO: quality score 67.39/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- SKIPPED FOR NOW AI: quality score 59.81/100 is below the 65 needed to be watched
- SKIPPED FOR NOW 1nu: too little money in the pool (liquidity): $7,888, the bot needs at least $8,000
- REJECTED FOR GOOD Christmas: 10 wallets hold 80.9% of all coins (limit 45%); one wallet holds 80.1% of all coins (limit 15%)

## Warnings (problems the bot ran into)
- enrichment: goplus: too many requests
- ignored an impossible-looking price for Optimus: 145 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for MCU: a total coin value of $4 billion; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for Anthropic: 86 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for FISH: 56 times the price one check earlier; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for POICHONK: 18,620 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for POICHONK: 9,759 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support
- ignored an impossible-looking price for TOYS: a price far bigger than the money in the pool could support
- ignored an impossible-looking price for Kuminga: 6,467 times the price one check earlier; more than 1,000 times the buy price; a price far bigger than the money in the pool could support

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
