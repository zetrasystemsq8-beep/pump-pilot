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
- A real token account also needs about $0.126775 refundable rent per open position ($0.253549 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -97.82%, cost $0.002028, unrealised -$0.002028, score 29.69 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +60.08%, cost $0.004598, unrealised -$0.004598, score 19.56 [exit pending] - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (2 watched, 18 still being checked)
- PQC: score 75.45 - score 75.45 / confidence 0.85 not eligible - 44H1Y1otZ3r68utTjx7gEVjSh6DTGRBzq3y2AT3mxhav
- DOOM: score 65.13 - score 65.13 / confidence 0.9625 not eligible - ENJWvWhje5rgKTpuQQZQq1zQG8QKVmr7mWbZSH6npump

## This run (cycle 357)
- New tokens discovered: 21
- SELL Buffett: stop-loss at -99.98%
- SELL クマ: liquidity fell 100%
- REJECT-FOR-NOW SI: score 54.55 below 65
- REJECT-FOR-NOW Saskia: volume below minimum
- REJECT-FOR-NOW YELLOWS: volume below minimum
- REJECT-FOR-NOW maxxxing: volume below minimum
- REJECT-FOR-NOW Hedhog: volume below minimum
- WATCH PQC: score 75.45 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +284.86% in 1h
- REJECT-FOR-NOW USAID: score 63.27 below 65
- REJECT-FOR-NOW PIHAO: volume below minimum
- WATCH DOOM: score 65.13 / confidence 0.9625 not eligible; falling now -16.37% in 5m
- REJECT-FOR-NOW Clavicular: score 57.95 below 65

Data: GeckoTerminal, DexScreener and GoPlus.
