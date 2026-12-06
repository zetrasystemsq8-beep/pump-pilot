# PumpPilot report

PAPER TRADING ONLY. Simulated fills can differ greatly from real execution.
Cost profile: lab - HYPOTHETICAL: base network fee only. No priority fee and no token-account rent. Results overstate what live trading could achieve.

## Portfolio
- Starting balance: $1.000000
- Cash balance: $0.974354 (spendable $0.474354)
- Total value if sold now: $0.985717 (-1.43%)
- Open positions: 2, closed: 3
- Open value: $0.012067 at market price, $0.011363 after exit costs

## Results
- Realised P/L (net): -$0.014422
- Realised price movement (gross, before costs): -$0.010350
- Unrealised P/L (not profit until sold): $0.000139
- Total costs: $0.004781 (platform $0.000802, network $0.002683, slippage and impact $0.001297)
- Winning / losing trades: 0 / 3, win rate 0.0%
- Average closed return: -65.87%
- Maximum drawdown: 2.01%
- Failed transactions: 1
- Best position: クマ +23.57% (open, not realised)
- Worst position: A=NUS -100.00% (closed)

## Reality check
- Priority fees under the realistic profile would add about $0.053652
- Realised P/L after those fees: -$0.068074
- A real token account also needs about $0.128400 refundable rent per open position ($0.256800 for the current positions)

## Profit allocation (bookkeeping only)
- Reinvest: $0.000000, protected reserve: $0.000000, operating reserve: $0.000000

## Open positions
- Buffett: price -99.98%, cost $0.002028, unrealised -$0.002028, score 41.42 [exit pending] - 37Ua5h5hMjTjHydj9VG83mYMphSnXcfqWr1B86QVrHyM
- クマ: price +40.02%, cost $0.009195, unrealised $0.002168, score 86.49 - HJCbNhhBosnFAfWko6DU3jVC7qDpHeSchr5xLrPoGNLn

## Watchlist (2 watched, 18 still being checked)
- ACR: score 79 - score 79 / confidence 0.85 not eligible - 2dTcr3uV2GTPDG2mncfhSj7BQi6KtvGtWL9qnzUTa9FG
- Clavicular: score 75.2 - score 75.2 / confidence 0.85 not eligible - DFTzw7HDtftZKQ3NpxMfYYJU97JNaDXZmbRYGdgwts12

## This run (cycle 302)
- New tokens discovered: 36
- SELL Buffett: stop-loss at -99.98%
- HOLD クマ: healthy enough: +40.02% since entry, score 86.49
- REJECT-FOR-NOW G0TF: volume below minimum
- REJECT-FOR-NOW cap: liquidity below minimum
- REJECT-FOR-NOW LINGUINI: liquidity below minimum
- REJECT-FOR-NOW BIBI: liquidity below minimum
- REJECT-FOR-NOW bestbuy: liquidity below minimum
- WATCH ACR: score 79 / confidence 0.85 not eligible; required safety data unknown: top10Pct
- WATCH Clavicular: score 75.2 / confidence 0.85 not eligible; required safety data unknown: top10Pct

Data: GeckoTerminal, DexScreener and GoPlus.
