# PumpPilot report

**PRACTICE ONLY (PAPER TRADING ONLY).** No real money is used. Practice fills can be much better than real ones.
Cost setting: **lab**. HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.
Last run: 2026-12-08 09:55 UTC. The bot has run 799 times so far.

## In plain words
- Your pretend money is **$0.9531**. You started with $1.00, so that is -4.69%.
- The bot is holding **2 coins** right now (see "Coins held" below).
- 12 trades finished so far: **3 won, 9 lost**. Profit or loss locked in: -$0.0363.
- This run found **30 new coins** and made 18 decisions: 0 bought, 0 sold, 1 could not be sold (nobody will buy them), 12 on the watch list, 4 said no.
- The most common reasons for saying no: quality score too low (2); a few wallets own too much (2).
- **1 problem reported this run** (see "Warnings"). The bot never buys when data is missing.
- **Too early to judge: 12 finished trades so far, and at least 100 are needed before the results mean anything.**

## Your pretend money
- Started with: $1.00
- Total value if everything were sold now: $0.9531 (-4.69%)
- Cash: $0.9442. The bot may spend $0.4442 of it; $0.5000 is kept back as a safety reserve.
- Coins held: 2. Coins sold completely: 12.
- Books check: start $1.00 plus locked-in result -$0.0363 should equal cash $0.9442 plus $0.0195 still tied up in coins at their buy cost. It balances.
- Value of the coins held: $0.1854 at today's prices, about $0.0089 after the cost of selling.

## How the trades went
- Profit or loss locked in (after costs): -$0.0363
- Profit or loss only on paper (coins not sold yet): -$0.0106. This is not real profit until the coin is sold.
- Costs paid so far: $0.0153 (platform fees $0.0025, network fees $0.0088, price slippage $0.0040)
- Trades won / lost: 3 / 9 (25% won)
- Average result per finished trade: -32.59%
- Biggest fall from the highest value: 4.81%
- Trades that failed to go through: 6
- Best coin: Blip +21.63% (sold)
- Worst coin: Buffett -100.00% (still held, not locked in)

## Scorecard: is the strategy any good?
**Too early to judge: 12 finished trades so far, and at least 100 are needed before the results mean anything.**
- Net result after realistic costs: -$0.1926 over 12 finished trades
- The same trades before the extra fees a real wallet would pay: -$0.0360. Those extra fees alone cost $0.1565, which is why trades this small could never work with real money.
- Win rate: 0%
- Profit factor: 0.00 (profit made for every $1 lost; it must be well above 1)
- Average winning trade: not enough data yet. Average losing trade: -$0.0160
- Expectancy (average result per trade): -$0.0160 (-179.20% of the amount spent)
- Cautious estimate of that average (95% sure it is at least this): -190.00%
- Per-trade Sharpe-like ratio: -9.39
- Biggest fall in value from finished trades: 19.3%
- Checks that must all pass before the strategy counts as proven:
  - not yet: enough finished trades (12 of the 100 needed)
  - not yet: average trade makes money after costs (average result per trade is above zero)
  - not yet: still positive in a bad-luck case (the cautious (95%) estimate of the average is above zero)
  - not yet: wins outweigh losses (profit factor at least 1.3)
  - not yet: the later trades also make money (the most recent 40% of trades (at least 30) are profitable)
  - not yet: results are consistent over time (at least 3 of 4 time periods are profitable)
  - passed: losses stay small (the biggest fall stays under 20%)

## Finished trades (newest first)
- 5 of 12 finished trades lost almost everything (the coin crashed or its pool was emptied).
- Blip: bought with a quality score of 81.03/100 and $27,585 in the pool, held 11.8 hours. Result +21.63% ($0.0017). Highest price reached: +175.10% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- MEMESTONK: bought with a quality score of 87.92/100 and $38,147 in the pool, held 12.9 hours. Result -34.03% (-$0.0034). Highest price reached: +77.30% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- PJ.2.1: bought with a quality score of 80.85/100 and $19,278 in the pool, held 15 minutes. Result -41.69% (-$0.0032). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 31.4% below the buy price
- PumpFrog: bought with a quality score of 85.77/100 and $78,021 in the pool, held 12.9 hours. Result +15.15% ($0.0015). Highest price reached: +59.47% against the buy price. How it ended: trailing stop: the price fell 30.8% from its highest point since the buy
- FISHBILL: bought with a quality score of 81.29/100 and $18,461 in the pool, held 30 minutes. Result -44.14% (-$0.0035). Highest price reached: +39.99% against the buy price. How it ended: stop-loss: the price fell 33.3% below the buy price
- Next: bought with a quality score of 88.14/100 and $33,162 in the pool, held 10 minutes. Result -58.19% (-$0.0057). Highest price reached: +0.00% against the buy price. How it ended: stop-loss: the price fell 50.9% below the buy price
- クマ: bought with a quality score of 86.35/100 and $54,081 in the pool, held 8.3 hours. Result -35.36% (-$0.0033). Highest price reached: +60.56% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- WBTC: bought with a quality score of 90.05/100 and $42,729 in the pool, held 70 minutes. Result -36.51% (-$0.0038). Highest price reached: +24.26% against the buy price. How it ended: stop-loss: the price fell 26.6% below the buy price
- Buffett: bought with a quality score of 80.86/100 and $37,185 in the pool, held 8.4 hours. Result +19.61% ($0.0016). Highest price reached: +157.22% against the buy price. The pool was emptied. How it ended: unable to sell for too long: insufficient liquidity to sell
- Datacat: bought with a quality score of 84.54/100 and $44,726 in the pool, held 10 minutes. Result -42.97% (-$0.0039). Highest price reached: +9.19% against the buy price. How it ended: stop-loss at -33.52%
- Pinu: bought with a quality score of 88.5/100 and $32,716 in the pool, held 20 minutes. Result -54.63% (-$0.0056). Highest price reached: +0.00% against the buy price. How it ended: stop-loss at -46.46%
- A=NUS: bought with a quality score of 81.89/100 and $33,142 in the pool, held 15 minutes. Result -100.00% (-$0.0086). Highest price reached: +26.74% against the buy price. How it ended: stop-loss at -98.80%; remaining value below the network fee

## If this were real money
- Real trades pay extra network fees. Here that would add about $0.1753, leaving -$0.2116 locked in.
- Each coin also needs a refundable deposit of about $0.1228 on the real network. That is far more than the $0.0100 spent on one coin, which is why tiny real trades do not work.

## How any profit would be split (bookkeeping only, no money moves)
- Reinvested: $0.0000. Protected reserve: $0.0000. Running costs: $0.0000.

## Coins held right now
- PCB: price +1.94% since the buy, spent $0.0099, paper profit or loss -$0.0010, quality score 46.68/100 - ALTrUMCwTn8WggDKRxRaAaJu9sqpYeWEKh8Qrw2pump
- Buffett: price +1857.76% since the buy, spent $0.0096, paper profit or loss -$0.0096, quality score 22.25/100 (selling is being retried) - 9JhXc7RrRnqFk537mkX4BGK5u42hD6ZiXnBaBGxofjZf

## Watch list
12 coins on the watch list (passed the first checks, waiting for a good moment to buy). 6 more are still being checked.
- Jackson: quality score 81.73/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - G57Crm5LG3egUmPQ6jkabppmWyCn3BUeya3q1ZdKMKUV
- ALM: quality score 81.39/100. Why not bought yet: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet) - pbbRNZxHz3r767AGJZ5nyJu8E1yUr4QpFwvJMYZEXva
- Santa hat: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - Ca7xyH3RJaa5zEgLGLvwX6G5rvQGSj9F3YiyzbQCDXvF
- QRL: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 81JutE9Kg9ydYcwosaYufP2WxuXUUtwUWuXNT2f7ZVGu
- PFP: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - N7rn66gXKgnrYknAhFSnhokEVe5nVQqy3SAha82fekj
- UBF: quality score 79/100. Why not bought yet: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 9ePGpnGGbTpxwb4YysNv6syEhhKAJpSjBWXwmXdgPnau
- 𝕏: quality score 78.62/100. Why not bought yet: quality score 78.62/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - J1gButASX7Xho1NE9r8WEBVrFx9G2GypYYMTp23sHtux
- 平安幸福: quality score 77.43/100. Why not bought yet: quality score 77.43/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 8Ec6FsDAynNWjiXiwh8ncVC7hifTP2Tik6jKJR8dmBkv
- BN254: quality score 73/100. Why not bought yet: quality score 73/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - AcrEJafNG2Tm74pSyuedsELhZNMtPzEJz5oyNdJhHXdS
- PUMP: quality score 70.86/100. Why not bought yet: quality score 70.86/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - J5VyLr7hZo9xiShLGvmZNWAjNXRpgrT26gSVmEwVWu3x
- ALM: quality score 69.15/100. Why not bought yet: quality score 69.15/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 21Y8oraVRfa5TAmALsEBNHeiR4EHNhDGtVQ5szNZRwcd
- ALM: quality score 65.94/100. Why not bought yet: quality score 65.94/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%) - 99NM5XhkzQd1XssvDCGpfgfep1VaT8RKuXcRkMx4c6pn

## What happened this run (run number 799)
- New coins found: 30
- COULD NOT SELL (practice) Buffett: money in the pool (liquidity) fell 100%, so the bot is getting out. The practice sale could not go through (insufficient liquidity to sell), so the bot keeps trying
- HOLDING PCB: keeping it: +1.94% since the buy, quality score 46.68/100
- WATCHING ALM: quality score 69.15/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); the information on who owns the coin is too old
- WATCHING BN254: quality score 73/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); the information on who owns the coin is too old
- WATCHING ALM: quality score 65.94/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); the information on who owns the coin is too old
- WATCHING 平安幸福: quality score 77.43/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price is spiking (+23.42
- WATCHING 𝕏: quality score 78.62/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING Santa hat: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot in
- WATCHING PUMP: quality score 70.86/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot
- WATCHING ALM: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet); price already rose a lot in the last hour (+155.13%), so it is probably too late
- WATCHING QRL: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING Jackson: missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING PFP: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- WATCHING UBF: quality score 79/100 (a buy needs 80+ and at least 85% of the data visible; it can see 85%); missing safety facts: share held by the top 10 wallets (the data provider has not published the list of biggest holders for this coin yet)
- SKIPPED FOR NOW Callout: quality score 59.82/100 is below the 65 needed to be watched
- SKIPPED FOR NOW BitJesus: quality score 62.97/100 is below the 65 needed to be watched
- REJECTED FOR GOOD QRL: 10 wallets hold 87.6% of all coins (limit 45%)
- REJECTED FOR GOOD 2027: 10 wallets hold 84.6% of all coins (limit 45%)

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
