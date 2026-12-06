# PumpPilot report

PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.
Cost profile: lab - HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.

## Portfolio
- Starting balance: $1.000000
- Cash balance: $0.980298 (spendable $0.480298)
- Total value if sold now: $0.986372 (-1.36%)
- Open positions: 2, closed: 3
- Open value: $0.006599 at market price, $0.006074 after exit costs

## Results
- Realised P/L (net): -$0.013076
- Realised price movement (gross, before costs): -$0.008151
- Unrealised P/L (not profit until sold): -$0.000552
- Total costs: $0.005345 (platform $0.000881, network $0.002995, slippage and impact $0.001469)
- Winning / losing trades: 0 / 3, win rate 0.0%
- Average closed return: -65.87%
- Maximum drawdown: 2.01%
- Failed transactions: 1
- Best position: クマ +30.70% (open, not realised)
- Worst position: A=NUS -100.00% (closed)

## Reality check
- Priority fees under the realistic profile would add about $0.059896
- Realised P/L after those fees: -$0.072971
- A real token account also needs about $0.127028 refundable rent per open position ($0.254055 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -99.98%, cost $0.002028, unrealised -$0.002028, score 30.1 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +53.13%, cost $0.004598, unrealised $0.001476, score 88.04 - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (4 watched, 16 still being checked)
- SuperELON: score 85 - required safety data unknown: top10Pct - 5AH5m9AFo2gARhakY5iwtb3u8MtQ3ttWpdvfFs1A2Dtm
- PMC: score 82.71 - required safety data unknown: top10Pct - 7KgxCSJQkyRyxDYrsAmXGVqvDvyFyxj33PUxB1Vgqam4
- ACR: score 79 - score 79 / confidence 0.85 not eligible - 2dTcr3uV2GTPDG2mncfhSj7BQi6KtvGtWL9qnzUTa9FG
- Nasduck: score 79 - score 79 / confidence 0.85 not eligible - HsbP4mRwaSENEo8VKzkPWkSxv3hb9uGuw5vcvv3WfE7j

## This run (cycle 306)
- New tokens discovered: 38
- SELL Buffett: stop-loss at -99.98%
- HOLD クマ: healthy enough: +53.13% since entry, score 88.04
- REJECT-FOR-NOW G0TF: volume below minimum
- REJECT-FOR-NOW cap: liquidity below minimum
- REJECT-FOR-NOW LINGUINI: liquidity below minimum
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW bestbuy: liquidity below minimum
- WATCH ACR: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT-FOR-NOW Clavicular: volume below minimum
- WATCH PMC: required safety data unknown: top10Pct
- REJECT-FOR-NOW SATINU: liquidity below minimum
- WATCH SuperELON: required safety data unknown: top10Pct
- WATCH Nasduck: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct; spiking, not chasing +191.38% in 5m; already ran too far +1201.88% in 1h; price
- REJECT-FOR-NOW FLY: score 54.48 below 65

## Warnings
- enrichment: goplus: too many requests

Data: GeckoTerminal, DexScreener and GoPlus.
