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
- A real token account also needs about $0.126426 refundable rent per open position ($0.252853 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -97.82%, cost $0.002028, unrealised -$0.002028, score 30.06 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +60.08%, cost $0.004598, unrealised -$0.004598, score 57.71 [exit pending] - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (8 watched, 12 still being checked)
- Suzy: score 80.41 - required safety data unknown: top10Pct - AL4VhNHt4gkCWnaTY5ERASgTLiK2GaDgtTANg8XYb1X6
- Democat: score 79.67 - score 79.67 / confidence 0.85 not eligible - 6dUMPvX1zjYB3gjTAxsysVNAy4MRMpNVmU5mNAxpoSYo
- MOTES: score 79 - score 79 / confidence 0.85 not eligible - 9VFmC2fSTduTWjgBiudAmBdkBWRMQKmNP4a74EFx7BT9
- ACR: score 79 - score 79 / confidence 0.85 not eligible - RCfdXQsoEiqiAEzZMTndfSPZRZ7ErpQxDav3BrXEwbn
- Nasduck: score 78.51 - score 78.51 / confidence 0.85 not eligible - 92cwxmpFornLpSSRF193HnaeGgJmNRCajAhrWFuACyWB
- PMC: score 76.36 - score 76.36 / confidence 0.85 not eligible - 7KgxCSJQkyRyxDYrsAmXGVqvDvyFyxj33PUxB1Vgqam4
- miao: score 75.16 - score 75.16 / confidence 0.85 not eligible - zCN7AhfJUkGZbsFCjqFk3LZedVYXa4azjHggLnPt25U
- RABBIT: score 67.43 - score 67.43 / confidence 0.85 not eligible - 9x132veg4JJpgAbxPSdjeo4Hv7PJKhSAw8wBsgx9gZXn

## This run (cycle 316)
- New tokens discovered: 32
- SELL Buffett: stop-loss at -99.98%
- SELL クマ: liquidity fell 100%
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW Clavicular: volume below minimum
- WATCH PMC: score 76.36 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH miao: score 75.16 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +235.19% in 1h
- WATCH Suzy: required safety data unknown: top10Pct; already ran too far +243.72% in 1h
- WATCH Democat: score 79.67 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH MOTES: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH ACR: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH Nasduck: score 78.51 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH RABBIT: score 67.43 / confidence 0.85 not eligible; required safety data unknown: top10Pct

## Warnings
- enrichment: goplus: too many requests

Data: GeckoTerminal, DexScreener and GoPlus.
