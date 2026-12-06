# PumpPilot report

PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.
Cost profile: lab - HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.

## Portfolio
- Starting balance: $1.000000
- Cash balance: $0.980298 (spendable $0.480298)
- Total value if sold now: $0.986576 (-1.34%)
- Open positions: 2, closed: 3
- Open value: $0.006851 at market price, $0.006278 after exit costs

## Results
- Realised P/L (net): -$0.013076
- Realised price movement (gross, before costs): -$0.008151
- Unrealised P/L (not profit until sold): -$0.000348
- Total costs: $0.005345 (platform $0.000881, network $0.002995, slippage and impact $0.001469)
- Winning / losing trades: 0 / 3, win rate 0.0%
- Average closed return: -65.87%
- Maximum drawdown: 2.01%
- Failed transactions: 1
- Best position: クマ +32.92% (open, not realised)
- Worst position: A=NUS -100.00% (closed)

## Reality check
- Priority fees under the realistic profile would add about $0.059896
- Realised P/L after those fees: -$0.072971
- A real token account also needs about $0.127015 refundable rent per open position ($0.254031 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -97.82%, cost $0.002028, unrealised -$0.002028, score 24.09 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +58.02%, cost $0.004598, unrealised $0.001681, score 88.99 - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (5 watched, 13 still being checked)
- MOTES: score 85 - required safety data unknown: top10Pct - 9VFmC2fSTduTWjgBiudAmBdkBWRMQKmNP4a74EFx7BT9
- PMC: score 82.27 - required safety data unknown: top10Pct - 7KgxCSJQkyRyxDYrsAmXGVqvDvyFyxj33PUxB1Vgqam4
- Suzy: score 81.57 - required safety data unknown: top10Pct - AL4VhNHt4gkCWnaTY5ERASgTLiK2GaDgtTANg8XYb1X6
- Democat: score 80.69 - required safety data unknown: top10Pct - 6dUMPvX1zjYB3gjTAxsysVNAy4MRMpNVmU5mNAxpoSYo
- miao: score 79.86 - score 79.86 / confidence 0.85 not eligible - zCN7AhfJUkGZbsFCjqFk3LZedVYXa4azjHggLnPt25U

## This run (cycle 313)
- New tokens discovered: 33
- SELL Buffett: stop-loss at -99.98%
- HOLD クマ: healthy enough: +58.02% since entry, score 88.99
- REJECT-FOR-NOW G0TF: volume below minimum
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW Clavicular: volume below minimum
- WATCH PMC: required safety data unknown: top10Pct; already ran too far +169.18% in 1h
- REJECT FLY: liquidity down 100% from recent high
- WATCH miao: score 79.86 / confidence 0.85 not eligible; required safety data unknown: top10Pct; already ran too far +192.74% in 1h
- WATCH Suzy: required safety data unknown: top10Pct; already ran too far +174.04% in 1h
- WATCH Democat: required safety data unknown: top10Pct
- REJECT-FOR-NOW Clavicular: score 38.42 below 65
- WATCH MOTES: required safety data unknown: top10Pct
- REJECT-FOR-NOW MUSED: liquidity below minimum

Data: GeckoTerminal, DexScreener and GoPlus.
