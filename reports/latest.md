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
- A real token account also needs about $0.125720 refundable rent per open position ($0.251440 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -97.82%, cost $0.002028, unrealised -$0.002028, score 29.95 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +60.08%, cost $0.004598, unrealised -$0.004598, score 19.76 [exit pending] - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (7 watched, 12 still being checked)
- SI: score 84.95 - required safety data unknown: top10Pct - 3jDFnXYgUmirmezBGvioWCtUX8UuafqeQrUVoy4SG4f5
- POLYBEAR: score 81.64 - required safety data unknown: top10Pct - DvwmLgK5feBX8TEqdPKxscrKxa2ChiSrY81KRB1LKQEY
- QRL: score 79.94 - score 79.94 / confidence 0.85 not eligible - GyifApuPzRg5tSmWEyHLFfK83bkgNnbSSnBXRz8nEv2t
- MINT: score 75.04 - score 75.04 / confidence 0.85 not eligible - 7HrGQdYhbVCbR36saVyPQNyi2v1edZAHkPgFdSicPVjf
- MOTES: score 73 - score 73 / confidence 0.85 not eligible - 9VFmC2fSTduTWjgBiudAmBdkBWRMQKmNP4a74EFx7BT9
- QRL: score 73 - score 73 / confidence 0.85 not eligible - BA5ojS3LpcVsM2EBNJk2bdGtbcuD88pKbyT6kypQgJUC
- Hare: score 73 - score 73 / confidence 0.85 not eligible - Fk8X6nQKMvS3Ljw1RWKVdbiRLfxZ3Cmb9rh2qtGhYUbt

## This run (cycle 328)
- New tokens discovered: 34
- SELL Buffett: stop-loss at -99.98%
- SELL クマ: liquidity fell 100%
- WATCH MOTES: score 73 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH QRL: score 73 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT SCUM: top 10 wallets hold 89.7%
- WATCH Hare: score 73 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH QRL: score 79.94 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +201.16% in 1h
- WATCH SI: required safety data unknown: top10Pct
- WATCH POLYBEAR: required safety data unknown: top10Pct
- REJECT-FOR-NOW sol: liquidity below minimum
- WATCH MINT: score 75.04 / confidence 0.85 not eligible; required safety data unknown: top10Pct; spiking, not chasing +21.97% in 5m; already ran too far +33763.72% in 1h
- REJECT-FOR-NOW 100: liquidity below minimum

Data: GeckoTerminal, DexScreener and GoPlus.
