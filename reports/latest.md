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
- A real token account also needs about $0.126119 refundable rent per open position ($0.252239 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -97.82%, cost $0.002028, unrealised -$0.002028, score 30 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +60.08%, cost $0.004598, unrealised -$0.004598, score 55.61 [exit pending] - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (7 watched, 12 still being checked)
- Nasduck: score 80.98 - required safety data unknown: top10Pct - 92cwxmpFornLpSSRF193HnaeGgJmNRCajAhrWFuACyWB
- QRL: score 79 - score 79 / confidence 0.85 not eligible - BA5ojS3LpcVsM2EBNJk2bdGtbcuD88pKbyT6kypQgJUC
- Hare: score 79 - score 79 / confidence 0.85 not eligible - Fk8X6nQKMvS3Ljw1RWKVdbiRLfxZ3Cmb9rh2qtGhYUbt
- MOTES: score 73 - score 73 / confidence 0.85 not eligible - 9VFmC2fSTduTWjgBiudAmBdkBWRMQKmNP4a74EFx7BT9
- PAWSAI: score 68.17 - score 68.17 / confidence 0.85 not eligible - 3Y7eBibPtEtwBjsu2w8YKAfztWm8QvnJQGcKq2oANQYD
- SCUM: score 67.91 - score 67.91 / confidence 0.85 not eligible - CLfbQ2LswrXDxfGKdU5CnxuusGm5VhSkV6Yzg8g7CjKq
- RABBIT: score 67.39 - score 67.39 / confidence 0.85 not eligible - 9x132veg4JJpgAbxPSdjeo4Hv7PJKhSAw8wBsgx9gZXn

## This run (cycle 322)
- New tokens discovered: 36
- SELL Buffett: stop-loss at -99.98%
- SELL クマ: liquidity fell 100%
- REJECT-FOR-NOW Clavicular: volume below minimum
- WATCH MOTES: score 73 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT ACR: top 10 wallets hold 96.3%
- WATCH Nasduck: required safety data unknown: top10Pct; already ran too far +220.69% in 1h
- WATCH RABBIT: score 67.39 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH QRL: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH PAWSAI: score 68.17 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +171.74% in 1h
- WATCH SCUM: score 67.91 / confidence 0.85 not eligible; required safety data unknown: top10Pct; spiking, not chasing +70.41% in 5m; already ran too far +658.31% in 1h; pric
- WATCH Hare: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct

Data: GeckoTerminal, DexScreener and GoPlus.
