# PumpPilot report

PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.
Cost profile: lab - HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.

## Portfolio
- Starting balance: $1.000000
- Cash balance: $0.974354 (spendable $0.474354)
- Total value if sold now: $0.985843 (-1.42%)
- Open positions: 2, closed: 3
- Open value: $0.012197 at market price, $0.011489 after exit costs

## Results
- Realised P/L (net): -$0.014422
- Realised price movement (gross, before costs): -$0.010350
- Unrealised P/L (not profit until sold): $0.000265
- Total costs: $0.004781 (platform $0.000802, network $0.002683, slippage and impact $0.001297)
- Winning / losing trades: 0 / 3, win rate 0.0%
- Average closed return: -65.87%
- Maximum drawdown: 2.01%
- Failed transactions: 1
- Best position: クマ +24.94% (open, not realised)
- Worst position: A=NUS -100.00% (closed)

## Reality check
- Priority fees under the realistic profile would add about $0.053652
- Realised P/L after those fees: -$0.068074
- A real token account also needs about $0.128152 refundable rent per open position ($0.256305 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -99.98%, cost $0.002028, unrealised -$0.002028, score 32.52 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +41.53%, cost $0.009195, unrealised $0.002294, score 86.49 - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (2 watched, 17 still being checked)
- PMC: score 79.24 - score 79.24 / confidence 0.85 not eligible - 7KgxCSJQkyRyxDYrsAmXGVqvDvyFyxj33PUxB1Vgqam4
- ACR: score 79 - score 79 / confidence 0.85 not eligible - 2dTcr3uV2GTPDG2mncfhSj7BQi6KtvGtWL9qnzUTa9FG

## This run (cycle 303)
- New tokens discovered: 35
- SELL Buffett: stop-loss at -99.98%
- HOLD クマ: healthy enough: +41.53% since entry, score 86.49
- REJECT-FOR-NOW G0TF: volume below minimum
- REJECT-FOR-NOW cap: liquidity below minimum
- REJECT-FOR-NOW LINGUINI: liquidity below minimum
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW bestbuy: liquidity below minimum
- WATCH ACR: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT Clavicular: liquidity down 100% from recent high
- REJECT-FOR-NOW Clavicular: volume below minimum
- WATCH PMC: score 79.24 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- REJECT-FOR-NOW SATINU: liquidity below minimum
- REJECT-FOR-NOW trench: liquidity below minimum

Data: GeckoTerminal, DexScreener and GoPlus.
