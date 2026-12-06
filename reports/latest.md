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
- A real token account also needs about $0.126587 refundable rent per open position ($0.253174 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -97.82%, cost $0.002028, unrealised -$0.002028, score 30.07 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +60.08%, cost $0.004598, unrealised -$0.004598, score 58.04 [exit pending] - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (6 watched, 12 still being checked)
- MOTES: score 85 - required safety data unknown: top10Pct - 9VFmC2fSTduTWjgBiudAmBdkBWRMQKmNP4a74EFx7BT9
- Suzy: score 81.17 - required safety data unknown: top10Pct - AL4VhNHt4gkCWnaTY5ERASgTLiK2GaDgtTANg8XYb1X6
- Democat: score 79.19 - score 79.19 / confidence 0.85 not eligible - 6dUMPvX1zjYB3gjTAxsysVNAy4MRMpNVmU5mNAxpoSYo
- ACR: score 79 - score 79 / confidence 0.85 not eligible - RCfdXQsoEiqiAEzZMTndfSPZRZ7ErpQxDav3BrXEwbn
- PMC: score 76.17 - score 76.17 / confidence 0.85 not eligible - 7KgxCSJQkyRyxDYrsAmXGVqvDvyFyxj33PUxB1Vgqam4
- miao: score 74.15 - score 74.15 / confidence 0.85 not eligible - zCN7AhfJUkGZbsFCjqFk3LZedVYXa4azjHggLnPt25U

## This run (cycle 315)
- New tokens discovered: 36
- SELL Buffett: stop-loss at -99.98%
- SELL クマ: liquidity fell 100%
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW Clavicular: volume below minimum
- WATCH PMC: score 76.17 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH miao: score 74.15 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +263.78% in 1h
- WATCH Suzy: required safety data unknown: top10Pct; already ran too far +213.19% in 1h
- WATCH Democat: score 79.19 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT Clavicular: liquidity down 100% from recent high
- WATCH MOTES: required safety data unknown: top10Pct
- REJECT MINT: liquidity down 100% from recent high
- WATCH ACR: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct

## Warnings
- enrichment: goplus: too many requests

Data: GeckoTerminal, DexScreener and GoPlus.
