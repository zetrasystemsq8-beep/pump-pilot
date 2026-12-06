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
- A real token account also needs about $0.125812 refundable rent per open position ($0.251623 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -97.82%, cost $0.002028, unrealised -$0.002028, score 29.96 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +60.08%, cost $0.004598, unrealised -$0.004598, score 19.76 [exit pending] - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (8 watched, 12 still being checked)
- SI: score 84.52 - required safety data unknown: top10Pct - 3jDFnXYgUmirmezBGvioWCtUX8UuafqeQrUVoy4SG4f5
- POLYBEAR: score 80.9 - required safety data unknown: top10Pct - DvwmLgK5feBX8TEqdPKxscrKxa2ChiSrY81KRB1LKQEY
- QRL: score 80.36 - required safety data unknown: top10Pct - GyifApuPzRg5tSmWEyHLFfK83bkgNnbSSnBXRz8nEv2t
- Hare: score 79 - score 79 / confidence 0.85 not eligible - Fk8X6nQKMvS3Ljw1RWKVdbiRLfxZ3Cmb9rh2qtGhYUbt
- MOTES: score 73 - score 73 / confidence 0.85 not eligible - 9VFmC2fSTduTWjgBiudAmBdkBWRMQKmNP4a74EFx7BT9
- QRL: score 73 - score 73 / confidence 0.85 not eligible - BA5ojS3LpcVsM2EBNJk2bdGtbcuD88pKbyT6kypQgJUC
- MINT: score 72.49 - score 72.49 / confidence 0.85 not eligible - 7HrGQdYhbVCbR36saVyPQNyi2v1edZAHkPgFdSicPVjf
- SCUM: score 70.36 - score 70.36 / confidence 0.85 not eligible - CLfbQ2LswrXDxfGKdU5CnxuusGm5VhSkV6Yzg8g7CjKq

## This run (cycle 327)
- New tokens discovered: 19
- SELL Buffett: stop-loss at -99.98%
- SELL クマ: liquidity fell 100%
- WATCH MOTES: score 73 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH QRL: score 73 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH SCUM: score 70.36 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +1546908.75% in 1h
- WATCH Hare: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH QRL: required safety data unknown: top10Pct; already ran too far +168.27% in 1h
- WATCH SI: required safety data unknown: top10Pct
- WATCH POLYBEAR: required safety data unknown: top10Pct; spiking, not chasing +30.80% in 5m; price jumped since the last check
- REJECT-FOR-NOW sol: liquidity below minimum
- WATCH MINT: score 72.49 / confidence 0.85 not eligible; required safety data unknown: top10Pct; spiking, not chasing +25.77% in 5m; already ran too far +27693.08% in 1h

Data: GeckoTerminal, DexScreener and GoPlus.
