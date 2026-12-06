# PumpPilot report

PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.
Cost profile: lab - HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.

## Portfolio
- Starting balance: $1.000000
- Cash balance: $0.980298 (spendable $0.480298)
- Total value if sold now: $0.986516 (-1.35%)
- Open positions: 2, closed: 3
- Open value: $0.006749 at market price, $0.006218 after exit costs

## Results
- Realised P/L (net): -$0.013076
- Realised price movement (gross, before costs): -$0.008151
- Unrealised P/L (not profit until sold): -$0.000408
- Total costs: $0.005345 (platform $0.000881, network $0.002995, slippage and impact $0.001469)
- Winning / losing trades: 0 / 3, win rate 0.0%
- Average closed return: -65.87%
- Maximum drawdown: 2.01%
- Failed transactions: 1
- Best position: クマ +32.26% (open, not realised)
- Worst position: A=NUS -100.00% (closed)

## Reality check
- Priority fees under the realistic profile would add about $0.059896
- Realised P/L after those fees: -$0.072971
- A real token account also needs about $0.127435 refundable rent per open position ($0.254869 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -99.98%, cost $0.002028, unrealised -$0.002028, score 30.1 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +56.61%, cost $0.004598, unrealised $0.001620, score 87.97 - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (6 watched, 14 still being checked)
- PMC: score 82.79 - required safety data unknown: top10Pct - 7KgxCSJQkyRyxDYrsAmXGVqvDvyFyxj33PUxB1Vgqam4
- ACR: score 79 - score 79 / confidence 0.85 not eligible - 2dTcr3uV2GTPDG2mncfhSj7BQi6KtvGtWL9qnzUTa9FG
- SuperELON: score 79 - score 79 / confidence 0.85 not eligible - 5AH5m9AFo2gARhakY5iwtb3u8MtQ3ttWpdvfFs1A2Dtm
- miao: score 76.92 - score 76.92 / confidence 0.85 not eligible - zCN7AhfJUkGZbsFCjqFk3LZedVYXa4azjHggLnPt25U
- Suzy: score 74.99 - score 74.99 / confidence 0.85 not eligible - AL4VhNHt4gkCWnaTY5ERASgTLiK2GaDgtTANg8XYb1X6
- Nasduck: score 73 - score 73 / confidence 0.85 not eligible - HsbP4mRwaSENEo8VKzkPWkSxv3hb9uGuw5vcvv3WfE7j

## This run (cycle 308)
- New tokens discovered: 34
- SELL Buffett: stop-loss at -99.98%
- HOLD クマ: healthy enough: +56.61% since entry, score 87.97
- REJECT-FOR-NOW G0TF: volume below minimum
- REJECT-FOR-NOW cap: liquidity below minimum
- REJECT-FOR-NOW LINGUINI: liquidity below minimum
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW bestbuy: liquidity below minimum
- WATCH ACR: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT-FOR-NOW Clavicular: volume below minimum
- WATCH PMC: required safety data unknown: top10Pct
- WATCH SuperELON: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH Nasduck: score 73 / confidence 0.85 not eligible; required safety data unknown: top10Pct; falling now -59.23% in 5m; already ran too far +1015.01% in 1h
- REJECT-FOR-NOW FLY: score 61.57 below 65
- REJECT-FOR-NOW Nasduck: score 57.13 below 65
- WATCH miao: score 76.92 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH Suzy: score 74.99 / confidence 0.85 not eligible; required safety data unknown: top10Pct

## Warnings
- enrichment: goplus: too many requests

Data: GeckoTerminal, DexScreener and GoPlus.
