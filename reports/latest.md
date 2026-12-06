# PumpPilot report

PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.
Cost profile: lab - HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.

## Portfolio
- Starting balance: $1.000000
- Cash balance: $0.974354 (spendable $0.474354)
- Total value if sold now: $0.984463 (-1.55%)
- Open positions: 2, closed: 3
- Open value: $0.010768 at market price, $0.010109 after exit costs

## Results
- Realised P/L (net): -$0.014422
- Realised price movement (gross, before costs): -$0.010350
- Unrealised P/L (not profit until sold): -$0.001115
- Total costs: $0.004781 (platform $0.000802, network $0.002683, slippage and impact $0.001297)
- Winning / losing trades: 0 / 3, win rate 0.0%
- Average closed return: -65.87%
- Maximum drawdown: 2.01%
- Failed transactions: 1
- Best position: Buffett +19.61% (open, not realised)
- Worst position: A=NUS -100.00% (closed)

## Reality check
- Priority fees under the realistic profile would add about $0.053652
- Realised P/L after those fees: -$0.068074
- A real token account also needs about $0.126974 refundable rent per open position ($0.253947 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -99.98%, cost $0.002028, unrealised -$0.002028, score 55.31 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +24.95%, cost $0.009195, unrealised $0.000914, score 86.43 - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (2 watched, 14 still being checked)
- Xmas Cat: score 78.64 - score 78.64 / confidence 0.85 not eligible - 3Ap1A9w6oePwAnT6Nh8BmCNG8BbJMmcCSxqNDGY43aDR
- G20USA: score 78.07 - score 78.07 / confidence 0.85 not eligible - DZXUcMwqU5rbHJMVrkNFLM5MvCuZRBQmxfUpEPanFcw1

## This run (cycle 299)
- New tokens discovered: 34
- SELL Buffett: stop-loss at -99.98%
- HOLD クマ: healthy enough: +24.95% since entry, score 86.43
- REJECT-FOR-NOW GLOOP: volume below minimum
- REJECT-FOR-NOW G0TF: too few buyers
- REJECT POLYBEAR: liquidity down 100% from recent high
- WATCH G20USA: score 78.07 / confidence 0.85 not eligible; required safety data unknown: top10Pct; falling now -99.96% in 5m; weak 1h trend -99.87%
- REJECT GNOCCHI: liquidity down 100% from recent high
- WATCH Xmas Cat: score 78.64 / confidence 0.85 not eligible; required safety data unknown: top10Pct; weak 1h trend -100.00%
- REJECT-FOR-NOW cap: liquidity below minimum
- REJECT-FOR-NOW LINGUINI: liquidity below minimum
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW bestbuy: liquidity below minimum
- REJECT-FOR-NOW FIGHT: score 58.35 below 65
- REJECT QC: liquidity down 48% from recent high

Data: GeckoTerminal, DexScreener and GoPlus.
