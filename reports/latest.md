# PumpPilot report

PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.
Cost profile: lab - HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.

## Portfolio
- Starting balance: $1.000000
- Cash balance: $0.974354 (spendable $0.474354)
- Total value if sold now: $0.983253 (-1.67%)
- Open positions: 2, closed: 3
- Open value: $0.009515 at market price, $0.008899 after exit costs

## Results
- Realised P/L (net): -$0.014422
- Realised price movement (gross, before costs): -$0.010350
- Unrealised P/L (not profit until sold): -$0.002325
- Total costs: $0.004781 (platform $0.000802, network $0.002683, slippage and impact $0.001297)
- Winning / losing trades: 0 / 3, win rate 0.0%
- Average closed return: -65.87%
- Maximum drawdown: 2.01%
- Failed transactions: 1
- Best position: Buffett +19.61% (open, not realised)
- Worst position: A=NUS -100.00% (closed)

## Reality check
- Priority fees under the realistic profile would add about $0.053652
- Realised P/L after those fees: -$0.068074
- A real token account also needs about $0.125833 refundable rent per open position ($0.251666 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -99.98%, cost $0.002028, unrealised -$0.002028, score 55.21 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +10.40%, cost $0.009195, unrealised -$0.000296, score 86.58 - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (3 watched, 17 still being checked)
- POLYBEAR: score 82.11 - required safety data unknown: top10Pct - DjpCQ6jWq9g47kvvPQyHMLqkkgqJE7jQw9e2Vw8yigfA
- G20USA: score 79.63 - score 79.63 / confidence 0.85 not eligible - DZXUcMwqU5rbHJMVrkNFLM5MvCuZRBQmxfUpEPanFcw1
- Xmas Cat: score 78.64 - score 78.64 / confidence 0.85 not eligible - 3Ap1A9w6oePwAnT6Nh8BmCNG8BbJMmcCSxqNDGY43aDR

## This run (cycle 295)
- New tokens discovered: 32
- SELL Buffett: stop-loss at -99.98%
- HOLD クマ: healthy enough: +10.40% since entry, score 86.58
- REJECT-FOR-NOW QI: too few buyers
- REJECT-FOR-NOW NOAF: volume below minimum
- REJECT-FOR-NOW GLOOP: volume below minimum
- REJECT-FOR-NOW G0TF: too few buyers
- WATCH POLYBEAR: required safety data unknown: top10Pct; already ran too far +175.47% in 1h
- WATCH G20USA: score 79.63 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT-FOR-NOW GNOCCHI: score 63.81 below 65
- WATCH Xmas Cat: score 78.64 / confidence 0.85 not eligible; required safety data unknown: top10Pct; weak 1h trend -100.00%
- REJECT-FOR-NOW cap: liquidity below minimum
- REJECT-FOR-NOW LINGUINI: liquidity below minimum
- REJECT-FOR-NOW cap: liquidity below minimum
- REJECT-FOR-NOW QMEME: liquidity below minimum
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW mmrich: liquidity below minimum

Data: GeckoTerminal, DexScreener and GoPlus.
