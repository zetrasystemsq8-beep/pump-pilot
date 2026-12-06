# PumpPilot report

PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.
Cost profile: lab - HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.

## Portfolio
- Starting balance: $1.000000
- Cash balance: $0.980298 (spendable $0.480298)
- Total value if sold now: $0.980298 (-1.97%)
- Open positions: 2, closed: 3
- Open value: $0.006939 at market price, $0.000000 after exit costs

## Results
- Realised P/L (net): -$0.013076
- Realised price movement (gross, before costs): -$0.008151
- Unrealised P/L (not profit until sold): -$0.006626
- Total costs: $0.005345 (platform $0.000881, network $0.002995, slippage and impact $0.001469)
- Winning / losing trades: 0 / 3, win rate 0.0%
- Average closed return: -65.87%
- Maximum drawdown: 2.07%
- Failed transactions: 2
- Best position: Buffett +19.61% (open, not realised)
- Worst position: A=NUS -100.00% (closed)

## Reality check
- Priority fees under the realistic profile would add about $0.059896
- Realised P/L after those fees: -$0.072971
- A real token account also needs about $0.126726 refundable rent per open position ($0.253452 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -97.82%, cost $0.002028, unrealised -$0.002028, score 29.72 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +60.08%, cost $0.004598, unrealised -$0.004598, score 19.59 [exit pending] - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (3 watched, 15 still being checked)
- Democat: score 75.91 - score 75.91 / confidence 0.85 not eligible - GEjg6nVrqv5o33vfzCgZn7pt8dsebtrC9kzAXCsXAMF7
- ACR: score 73 - score 73 / confidence 0.85 not eligible - 4qroaFFwzrFC1XSkK3FMyaxEuF1xukSyw6yCM1MNyKvz
- PQC: score 66.54 - score 66.54 / confidence 0.85 not eligible - 44H1Y1otZ3r68utTjx7gEVjSh6DTGRBzq3y2AT3mxhav

## This run (cycle 354)
- New tokens discovered: 36
- SELL Buffett: stop-loss at -99.98%
- SELL クマ: liquidity fell 100%
- REJECT-FOR-NOW SI: score 54.55 below 65
- REJECT-FOR-NOW Saskia: volume below minimum
- REJECT-FOR-NOW YELLOWS: volume below minimum
- WATCH ACR: score 73 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT-FOR-NOW maxxxing: volume below minimum
- REJECT USBITCOIN: top 10 wallets hold 97.1%
- WATCH Democat: score 75.91 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT-FOR-NOW Hedhog: volume below minimum
- WATCH PQC: score 66.54 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT-FOR-NOW USAID: score 62.9 below 65
- REJECT Clavicular: liquidity down 100% from recent high

Data: GeckoTerminal, DexScreener and GoPlus.
