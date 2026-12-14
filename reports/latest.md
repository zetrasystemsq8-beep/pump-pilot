# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-14 07:50 UTC. The bot has run 2511 times so far.

## In plain words
- Your pretend money is **$0.9242**. You started with $1.00, so that is -7.58%.
- The bot is holding **2 coins** right now (see "Coins held" below).
- 27 trades finished so far: **6 won, 21 lost**. Profit or loss locked in: -$0.0876.
- This run found **19 new coins** and made 14 decisions: 0 bought, 0 sold, 9 on the watch list, 3 said no.
- The most common reasons for saying no: quality score too low (2); too little trading (volume) (1).
- **1 problem reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 27 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $0.9242 (-7.58%)
- Cash: $0.9043. The bot may spend $0.4043 of it; $0.5000 is kept back as a safety reserve.
- Coins held: 2. Coins sold completely: 27.
- Books check: start $1.00 plus locked-in result -$0.0876 should equal cash $0.9043 plus $0.0082 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.0212 at today's prices, about $0.0199 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): -$0.0876
- Profit or loss only on paper (coins not sold yet): $0.0117. This is not real profit until the coin is sold.
- Costs paid so far: $0.0332 (platform fees $0.0056, network fees $0.0188, price slippage $0.0088)
- Trades won / lost: 6 / 21 (22% won)
- Average result per finished trade: -37.24%
- Biggest fall from the highest value: 9.68%
- Trades that failed to go through: 10
- Best coin: BCAT +96.47% (still held, not locked in)
- Worst coin: wwwbtc -100.00% (written off, could not be sold)

## Scorecard: is the strategy any good?
**Too early to judge: 27 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$0.4183 over 27 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.0943. Those extra fees alone cost $0.3240, which is why trades this small could never work with real money.
- Win rate: 0% (counted after the extra real-wallet fees, so it can be lower than the win count above)
- Profit factor: 0.00 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: not enough data yet. Average losing trade: -$0.0155
- Expectancy (average result per trade): -$0.0155 (-170.17% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -180.98%
- Per-trade Sharpe-like ratio: -5.94
- Biggest fall in value from finished trades: 41.8%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (27 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - not yet: losses stay small (the biggest fall stays under 20%)
- Each strategy on its own:
  - baseline: 22 trades, net -$0.3375, win rate 0%
  - no-chase-v1: 5 trades, net -$0.0808, win rate 0%

## Finished trades (newest first)
- 10 of 27 finished trades lost almost everything (the coin crashed or its pool was emptied).
- xQc: bought with a quality score of 85.49/100 and $28,847 in the pool, held 65 minutes. Result -63.98% (-$0.0060). Highest price reached: +14.19% against the buy price. The pool was emptied. How it ended: stop-loss: the price fell 98.7% below the buy price; remaining value below the network fee
- NBR: bought with a quality score of 85.6/100 and $88,672 in the pool, held 24.0 hours. Result +32.64% ($0.0034). Highest price reached: +55.40% against the buy price. How it ended: held for the maximum time allowed
- BEATCAT: bought with a quality score of 86.54/100 and $62,904 in the pool, held 4.0 hours. Result +3.00% ($0.0003). Highest price reached: +94.56% against the buy price. How it ended: trailing stop: the price fell 61.4% from its highest point since the buy
- wwwbtc: bought with a quality score of 92.64/100 and $55,485 in the pool, held 9.3 hours. Result -100.00% (-$0.0117). Highest price reached: +2.74% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- BEAT: bought with a quality score of 81.24/100 and $68,434 in the pool, held 40 minutes. Result -38.17% (-$0.0032). Highest price reached: +5.80% against the buy price. How it ended: stop-loss: the price fell 27.2% below the buy price
- TOWN: bought with a quality score of 83.43/100 and $101,840 in the pool, held 18.3 hours. Result -35.64% (-$0.0030). Highest price reached: +66.42% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- NOAF: bought with a quality score of 87.56/100 and $76,404 in the pool, held 8.0 hours. Result -100.00% (-$0.0105). Highest price reached: +13.11% against the buy price. How it ended: stop-loss: the price fell 99.9% below the buy price; remaining value below the network fee
- GTA6: bought with a quality score of 86.5/100 and $87,765 in the pool, held 5.8 hours. Result -13.80% (-$0.0013). Highest price reached: +0.00% against the buy price. How it ended: money in the pool (liquidity) fell 100%, so the bot is getting out
- Olive: bought with a quality score of 86.5/100 and $85,476 in the pool, held 15.1 hours. Result -11.91% (-$0.0011). Highest price reached: +0.00% against the buy price. How it ended: serious warning sign: 10 wallets hold 100.0% of all coins (limit 45%)
- ®️: bought with a quality score of 81.08/100 and $36,930 in the pool, held 65 minutes. Result -39.02% (-$0.0030). Highest price reached: +8.04% against the buy price. How it ended: stop-loss: the price fell 27.4% below the buy price
- CATE: bought with a quality score of 81.71/100 and $50,183 in the pool, held 5 minutes. Result -55.78% (-$0.0046). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 47.5% below the buy price
- PCB: bought with a quality score of 84.66/100 and $641,500 in the pool, held 24.0 hours. Result +4.93% ($0.0005). Highest price reached: +18.72% against the buy price. How it ended: held for the maximum time allowed
- RUMORS: bought with a quality score of 87.51/100 and $37,789 in the pool, held 50 minutes. Result -48.14% (-$0.0046). Highest price reached: +18.03% against the buy price. How it ended: stop-loss: the price fell 39.7% below the buy price
- Shitcoin: bought with a quality score of 81.83/100 and $24,744 in the pool, held 20 minutes. Result -48.54% (-$0.0040). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 39.6% below the buy price
- Buffett: bought with a quality score of 87.09/100 and $39,187 in the pool, held 6.6 hours. Result -100.00% (-$0.0096). Highest price reached: +1857.76% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.3763, leaving -$0.4638 locked in.
- Each coin also needs a refundable deposit of about $0.1180 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $0.0000. Protected reserve: $0.0000. Running costs: $0.0000.

## Coins held right now
- UGR: price +149.64% since the buy, spent $0.0060, paper profit or loss $0.0074, quality score 92.68/100 - wS74KapwKzgAJKR3uTA4dCDAVAbK5u4VTTiecDppump
- BCAT: price +242.97% since the buy, spent $0.0022, paper profit or loss $0.0043, quality score 94/100 - 8M8o86wSg5Gsx3VjhmMcBBeWF8cfTKj6b3gD2kDspump

## Watch list
9 coins on the watch list (passed the first checks, waiting for a good moment to buy). 11 more are still being checked.
- XMAS PEPE: quality score 82.42/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - CGnrnguUXUoCrW1qy4kLdtokNN4gvdiGMwL5kCD8Jy8A
- XMAS PEPE: quality score 82.39/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - dEAtzQvj2iiCwtEJxjwEGJJZyXWWbpXxttQyrBJ4nYe
- WEIGHTS: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 3UVXWWjMKydtjJ8v3xvRW6dtzma7gKbLzJ64EkbZGihX
- LEAN: quality score 78.82/100. Why not bought yet: quality score 78.82/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 8yNLV5s4hva2pe4AYJrjuvodEe1YhaJknimDzt84mDge
- OSCAR: quality score 77.92/100. Why not bought yet: quality score 77.92/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - GUcT63KggyH6p6Pap6ughuKkTn7JZB6h6UTv3Hkq7tKv
- NEX Ai: quality score 77.75/100. Why not bought yet: quality score 77.75/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 5DaZ7mcFgzT2YJ1Lsw5Qm3xytvb7UKHzNggQ4xb1VrFe
- REX: quality score 77.4/100. Why not bought yet: quality score 77.4/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - BaVSFXZeN27eBud3VyBoAz1zQYWapihT5SRMhKhRb3py
- ETCHY: quality score 72.15/100. Why not bought yet: quality score 72.15/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - GYPZPUnYc9Fqh5YbGirrzsTTbHab33tnNFNsHyfK6RW5
- CATE: quality score 67.35/100. Why not bought yet: quality score 67.35/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - AeCMe5PzcpCN6EpVyannpQ174uNw2wjiF6MTDwJiLwN6

## What happened this run (run number 2511)
- New coins found: 19
- HOLDING UGR: keeping it: +149.64% since the buy, quality score 92.68/100
- HOLDING BCAT: keeping it: +242.97% since the buy, quality score 94/100
- WATCHING CATE: quality score 67.35/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING XMAS PEPE: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot in the last hour (+163.05%), so it is probably too late; price is already 157% above its lowest
- WATCHING OSCAR: quality score 77.92/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING WEIGHTS: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING XMAS PEPE: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+10.29% in 5 minutes), and the bot does not chase sudden jumps; price already rose a lot in the last h
- WATCHING NEX Ai: quality score 77.75/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING LEAN: quality score 78.82/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING ETCHY: quality score 72.15/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING REX: quality score 77.4/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+11.32%
- SKIPPED FOR NOW testicle: quality score 51.17/100 is below the 65 needed to be watched
- SKIPPED FOR NOW RUNE: quality score 57.42/100 is below the 65 needed to be watched
- SKIPPED FOR NOW HYPERFOX: too little trading in the last hour (volume): $317.88, the bot needs at least $2,000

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
