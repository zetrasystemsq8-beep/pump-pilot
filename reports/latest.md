# PumpPilot report

PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.
Cost profile: lab - HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.

## Portfolio
- Starting balance: $1.000000
- Cash balance: $0.980298 (spendable $0.480298)
- Total value if sold now: $0.986503 (-1.35%)
- Open positions: 2, closed: 3
- Open value: $0.006733 at market price, $0.006205 after exit costs

## Results
- Realised P/L (net): -$0.013076
- Realised price movement (gross, before costs): -$0.008151
- Unrealised P/L (not profit until sold): -$0.000421
- Total costs: $0.005345 (platform $0.000881, network $0.002995, slippage and impact $0.001469)
- Winning / losing trades: 0 / 3, win rate 0.0%
- Average closed return: -65.87%
- Maximum drawdown: 2.01%
- Failed transactions: 1
- Best position: クマ +32.12% (open, not realised)
- Worst position: A=NUS -100.00% (closed)

## Reality check
- Priority fees under the realistic profile would add about $0.059896
- Realised P/L after those fees: -$0.072971
- A real token account also needs about $0.126704 refundable rent per open position ($0.253409 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -99.98%, cost $0.002028, unrealised -$0.002028, score 30.1 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +56.25%, cost $0.004598, unrealised $0.001607, score 87.95 - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (5 watched, 15 still being checked)
- PMC: score 82.21 - required safety data unknown: top10Pct - 7KgxCSJQkyRyxDYrsAmXGVqvDvyFyxj33PUxB1Vgqam4
- Suzy: score 80.51 - required safety data unknown: top10Pct - AL4VhNHt4gkCWnaTY5ERASgTLiK2GaDgtTANg8XYb1X6
- Democat: score 78.53 - score 78.53 / confidence 0.85 not eligible - 6dUMPvX1zjYB3gjTAxsysVNAy4MRMpNVmU5mNAxpoSYo
- miao: score 77.69 - score 77.69 / confidence 0.85 not eligible - zCN7AhfJUkGZbsFCjqFk3LZedVYXa4azjHggLnPt25U
- FLY: score 67.64 - score 67.64 / confidence 0.85 not eligible - HkCCm8482qJpvrXeM25CKqdHLNcTXbTc1Gt7pjJ9meVd

## This run (cycle 311)
- New tokens discovered: 29
- SELL Buffett: stop-loss at -99.98%
- HOLD クマ: healthy enough: +56.25% since entry, score 87.95
- REJECT-FOR-NOW G0TF: volume below minimum
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW Clavicular: volume below minimum
- WATCH PMC: required safety data unknown: top10Pct; already ran too far +171.69% in 1h
- WATCH FLY: score 67.64 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +180.09% in 1h
- WATCH miao: score 77.69 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH Suzy: required safety data unknown: top10Pct
- WATCH Democat: score 78.53 / confidence 0.85 not eligible; required safety data unknown: top10Pct

Data: GeckoTerminal, DexScreener and GoPlus.
