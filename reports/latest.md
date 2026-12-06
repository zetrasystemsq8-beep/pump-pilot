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
- A real token account also needs about $0.126204 refundable rent per open position ($0.252408 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -97.82%, cost $0.002028, unrealised -$0.002028, score 30.04 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +60.08%, cost $0.004598, unrealised -$0.004598, score 56.59 [exit pending] - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (6 watched, 13 still being checked)
- Nasduck: score 81.7 - required safety data unknown: top10Pct - 92cwxmpFornLpSSRF193HnaeGgJmNRCajAhrWFuACyWB
- ACR: score 78.98 - score 78.98 / confidence 0.85 not eligible - RCfdXQsoEiqiAEzZMTndfSPZRZ7ErpQxDav3BrXEwbn
- QRL: score 78.58 - score 78.58 / confidence 0.85 not eligible - BA5ojS3LpcVsM2EBNJk2bdGtbcuD88pKbyT6kypQgJUC
- miao: score 75.42 - score 75.42 / confidence 0.85 not eligible - zCN7AhfJUkGZbsFCjqFk3LZedVYXa4azjHggLnPt25U
- MOTES: score 73 - score 73 / confidence 0.85 not eligible - 9VFmC2fSTduTWjgBiudAmBdkBWRMQKmNP4a74EFx7BT9
- RABBIT: score 67.39 - score 67.39 / confidence 0.85 not eligible - 9x132veg4JJpgAbxPSdjeo4Hv7PJKhSAw8wBsgx9gZXn

## This run (cycle 318)
- New tokens discovered: 29
- SELL Buffett: stop-loss at -99.98%
- SELL クマ: liquidity fell 100%
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW Clavicular: volume below minimum
- WATCH miao: score 75.42 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +225.00% in 1h
- WATCH MOTES: score 73 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH ACR: score 78.98 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH Nasduck: required safety data unknown: top10Pct
- WATCH RABBIT: score 67.39 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT-FOR-NOW DOLPHIN: liquidity below minimum
- REJECT-FOR-NOW Brahmos: volume below minimum
- WATCH QRL: score 78.58 / confidence 0.85 not eligible; required safety data unknown: top10Pct

Data: GeckoTerminal, DexScreener and GoPlus.
