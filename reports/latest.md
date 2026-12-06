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
- A real token account also needs about $0.126137 refundable rent per open position ($0.252275 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -97.82%, cost $0.002028, unrealised -$0.002028, score 29.86 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +60.08%, cost $0.004598, unrealised -$0.004598, score 19.75 [exit pending] - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (3 watched, 14 still being checked)
- QRL: score 73 - score 73 / confidence 0.85 not eligible - BA5ojS3LpcVsM2EBNJk2bdGtbcuD88pKbyT6kypQgJUC
- Clavicular: score 70.24 - score 70.24 / confidence 0.85 not eligible - 6cDH1hpMAnoB8U69aVhnsQ9Dj49L8CoFK2qau59R5RPc
- Clavicular: score 66.95 - score 66.95 / confidence 0.85 not eligible - hGpuA2SUdW5ric3stbGPBKC7354hAkFP8ruZipjgAic

## This run (cycle 339)
- New tokens discovered: 35
- SELL Buffett: stop-loss at -99.98%
- SELL クマ: liquidity fell 100%
- WATCH QRL: score 73 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT-FOR-NOW SI: score 62.04 below 65
- REJECT-FOR-NOW QTC: score 58.7 below 65
- REJECT P=NIS: liquidity down 42% from recent high
- WATCH Clavicular: score 70.24 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +347.93% in 1h
- REJECT-FOR-NOW Saskia: volume below minimum
- WATCH Clavicular: score 66.95 / confidence 0.85 not eligible; required safety data unknown: top10Pct; spiking, not chasing +26.15% in 5m; already ran too far +767.89% in 1h; pric
- REJECT-FOR-NOW YELLOWS: volume below minimum
- REJECT Zanara: liquidity down 66% from recent high
- REJECT-FOR-NOW Clavicular: score 52.88 below 65
- REJECT ZANARA: liquidity down 100% from recent high

## Warnings
- enrichment: goplus: too many requests

Data: GeckoTerminal, DexScreener and GoPlus.
