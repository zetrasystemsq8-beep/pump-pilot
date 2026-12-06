# PumpPilot report

PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.
Cost profile: lab - HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.

## Portfolio
- Starting balance: $1.000000
- Cash balance: $0.980298 (spendable $0.480298)
- Total value if sold now: $0.986587 (-1.34%)
- Open positions: 2, closed: 3
- Open value: $0.006821 at market price, $0.006289 after exit costs

## Results
- Realised P/L (net): -$0.013076
- Realised price movement (gross, before costs): -$0.008151
- Unrealised P/L (not profit until sold): -$0.000338
- Total costs: $0.005345 (platform $0.000881, network $0.002995, slippage and impact $0.001469)
- Winning / losing trades: 0 / 3, win rate 0.0%
- Average closed return: -65.87%
- Maximum drawdown: 2.01%
- Failed transactions: 1
- Best position: クマ +33.03% (open, not realised)
- Worst position: A=NUS -100.00% (closed)

## Reality check
- Priority fees under the realistic profile would add about $0.059896
- Realised P/L after those fees: -$0.072971
- A real token account also needs about $0.127337 refundable rent per open position ($0.254674 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -99.98%, cost $0.002028, unrealised -$0.002028, score 30.1 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +58.29%, cost $0.004598, unrealised $0.001691, score 87.94 - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (5 watched, 11 still being checked)
- PMC: score 82.53 - required safety data unknown: top10Pct - 7KgxCSJQkyRyxDYrsAmXGVqvDvyFyxj33PUxB1Vgqam4
- Suzy: score 78.55 - score 78.55 / confidence 0.85 not eligible - AL4VhNHt4gkCWnaTY5ERASgTLiK2GaDgtTANg8XYb1X6
- miao: score 78.31 - score 78.31 / confidence 0.85 not eligible - zCN7AhfJUkGZbsFCjqFk3LZedVYXa4azjHggLnPt25U
- Democat: score 75.66 - score 75.66 / confidence 0.85 not eligible - 6dUMPvX1zjYB3gjTAxsysVNAy4MRMpNVmU5mNAxpoSYo
- FLY: score 65.96 - score 65.96 / confidence 0.85 not eligible - HkCCm8482qJpvrXeM25CKqdHLNcTXbTc1Gt7pjJ9meVd

## This run (cycle 309)
- New tokens discovered: 36
- SELL Buffett: stop-loss at -99.98%
- HOLD クマ: healthy enough: +58.29% since entry, score 87.94
- REJECT-FOR-NOW G0TF: volume below minimum
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT ACR: creator holds 97.7%
- REJECT-FOR-NOW Clavicular: volume below minimum
- WATCH PMC: required safety data unknown: top10Pct; already ran too far +158.91% in 1h
- REJECT SuperELON: liquidity down 100% from recent high
- REJECT Nasduck: liquidity down 40% from recent high
- WATCH FLY: score 65.96 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +155.28% in 1h
- REJECT Nasduck: liquidity down 40% from recent high
- WATCH miao: score 78.31 / confidence 0.85 not eligible; required safety data unknown: top10Pct; spiking, not chasing +22.54% in 5m; price jumped since the last check
- WATCH Suzy: score 78.55 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH Democat: score 75.66 / confidence 0.85 not eligible; required safety data unknown: top10Pct

## Warnings
- enrichment: goplus: too many requests

Data: GeckoTerminal, DexScreener and GoPlus.
