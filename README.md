# PumpPilot

An autonomous, rule-based **paper-trading** bot for newly launched Pump.fun tokens.
It finds tokens, scores them, decides when to buy, hold and sell, and keeps the books for an
imaginary $1.00 portfolio.

> **Paper trading only.** There is no wallet, private key, signing or transaction code.
> No score or backtest guarantees profit. Real execution can differ greatly from this simulation.

No packages to install: only Node.js 20 or newer.

## Quick start (Termux)

```bash
# once, if not already done
termux-setup-storage
pkg install git nodejs-lts unzip

git clone https://github.com/YOUR_NAME/pump-pilot.git
cd pump-pilot
unzip -o ~/storage/downloads/pump-pilot.zip   # overwrites README.md and .gitignore

npm test          # no "npm install" needed
npm run sample    # offline demo with made-up tokens
npm run doctor    # checks the live data sources

git add -A
git commit -m "Add PumpPilot paper-trading bot"
git branch -M main          # only if the repository was empty
git push -u origin HEAD
```

If the push is rejected with a message about the `workflow` scope, your GitHub token needs
permission to edit workflow files (classic token: tick `workflow`; fine-grained token:
"Workflows: read and write").

## Reading the report (no trading knowledge needed)

Every report now starts with **"In plain words"**: a few sentences on how much pretend money there is,
what the bot did this run and why it said no. The last section, **"Words explained"**, defines every
term in the report using the bot's real settings (the text lives in `src/glossary.js`).

The reasons the bot gives for each decision are written in plain English too, for example
`too little money in the pool (liquidity): $1,500, the bot needs at least $8,000`.
Practice only: nothing here uses real money.

**Missing holder data.** If the data provider has not listed a coin's biggest holders, the bot never treats that as safe.
It asks again every `enrichment.retryIncompleteMinutes` (default 5), and the watch-list line says why the facts are missing.

## Is the strategy any good? (the scorecard)

Every report has a **Scorecard**. It judges finished trades only, after realistic costs (priority fees are
subtracted even under the `lab` setting): net result, win rate, profit factor, average win and loss,
expectancy, a cautious 95% estimate, a per-trade Sharpe-like ratio and the biggest fall.

A strategy counts as proven only if **all** checks pass (settings under `evaluation`): at least 100 finished trades,
a positive average after costs, a positive cautious estimate, profit factor of at least 1.3, the most recent 40%
of trades also profitable, at least 3 of 4 consecutive time periods profitable, and a biggest fall under 20%.
Until then the report says "Too early to judge" or "NOT PROVEN". Even a pass is not permission for real money.

**Books check.** The report shows that cash plus the cost of coins still held equals the start plus the locked-in result.

**Data log.** With `tracking.enabled` (default on) every run appends one short line per coin it saw, including every
newly found coin that was rejected, to `data/tracelog/<day>.jsonl` on the `bot-state` branch (kept for `tracking.retainDays`
days). Each line holds only what was known at that moment, so later strategy tests cannot look ahead. It is a few
hundred KB per day. Strategy backtests on this log are the next step; none exist yet.

**Maximum holding time.** Positions are now closed after `exit.maxHoldingHours` (default 24). Set it to `null` to turn that off.

## Read this first: costs decide everything at $0.01

A $0.01 trade is smaller than the fixed costs of real Solana trading. There are two cost profiles:

| Profile | What it charges | Result |
|---|---|---|
| `lab` (default) | 1.25% platform fee, slippage, price impact, base network fee (0.000005 SOL) | Trades happen. **Hypothetical**: results are better than live trading could be. |
| `realistic` | The above plus a 0.0001 SOL priority fee and about 0.00204 SOL refundable token-account rent | At $0.01 per token the bot should refuse every trade. |

At $80 per SOL, the realistic rent alone is about $0.16 per open token and a priority fee about
$0.008 per transaction. These fee values are assumptions you can edit, not live quotes.

Even `lab` costs are heavy: a round trip on $0.01 typically costs 12-20%. Every report shows a
"Reality check" with the result after realistic priority fees.

Switch with `"costProfile"` in `config/settings.json`, or for one local run:
`PUMPPILOT_COST_PROFILE=realistic npm start`.

## Commands

| Command | What it does |
|---|---|
| `npm start` | One full cycle against live data |
| `npm run loop` | Repeat every `scanIntervalMinutes` (keep the phone awake: `termux-wake-lock`) |
| `npm run doctor` | Test each data source once |
| `npm run sample` | Offline demo (synthetic data, not performance evidence) |
| `npm run report` | Show the saved portfolio |
| `npm run backtest -- data/snapshots` | Replay recorded snapshots with current settings |
| `npm run validate` | Check the settings file |
| `npm run telegram-test` | Send a test message |
| `npm run reset -- --confirm` | Delete the paper portfolio |
| `npm test` | Automated tests |

Local runs and GitHub runs keep **separate** portfolios: local data stays in `data/` (ignored by
git), GitHub saves to the `bot-state` branch.

## Activate GitHub Actions

1. Push to your default branch (scheduled workflows only run there).
2. Open the **Actions** tab and enable workflows if asked.
3. Choose **PumpPilot bot (paper trading)** > **Run workflow** > command `doctor`. All required
   checks should say PASS.
4. Run it again with command `run`. The report appears on the run's summary page.
5. From then on it runs on the schedule in `.github/workflows/bot.yml`.

If saving state fails with a permission error, check **Settings > Actions > General > Workflow
permissions**; an organisation policy can block the `contents: write` the job requests.

### Schedule and quotas

The default is **every 30 minutes**. GitHub's scheduler is not real-time: runs can be delayed or
dropped under load, and the shortest allowed interval is 5 minutes.

- **Private repository:** runs use your account's free Actions minutes (about 2,000 a month on
  GitHub Free, shared with your other private repositories). Every 30 minutes is about 1,440 runs a
  month, which fits only while runs stay around one minute. Check usage in your billing page and
  use an hourly cron (`'13 * * * *'`) if needed.
- **Public repository:** standard runners are free, so `'3-58/5 * * * *'` is reasonable. Your
  paper portfolio is then publicly visible. GitHub disables schedules in public repositories after
  60 days without repository activity.

The cron line controls GitHub runs. `scanIntervalMinutes` only controls `npm run loop`.
To pause the bot, disable the workflow in the Actions tab.

### Inspect history

Switch to the **bot-state** branch on GitHub, or from Termux:

```bash
git fetch origin bot-state
git show origin/bot-state:reports/latest.md
git show origin/bot-state:trade-history.json
git log --oneline origin/bot-state | head
```

## Telegram (optional)

1. In Telegram, talk to **@BotFather**, send `/newbot` and copy the token.
2. Send any message to your new bot.
3. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` in a browser and copy `chat.id`.
4. In the repository: **Settings > Secrets and variables > Actions > New repository secret**:
   `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
5. Run the workflow with command `telegram-test`.

Locally: `export TELEGRAM_BOT_TOKEN=... TELEGRAM_CHAT_ID=...`. Never put them in a file you commit.
Choose message types under `telegram.notify`. Without the secrets the bot runs silently.
"Token discovered" is off by default because it is very noisy.

## How it works

Each run does one cycle:

```
discover -> refresh market data -> holder/creator checks -> manage open positions
         -> evaluate watchlist -> size and buy -> account -> save -> report -> notify
```

| File | Job |
|---|---|
| `src/main.js` | Commands and run orchestration |
| `src/engine.js` | One trading cycle |
| `src/scanner.js` | Discovery and duplicate prevention |
| `src/market-data.js` | Market and security data, fallbacks, graduation |
| `src/adapters/` | One file per external API |
| `src/analyzer.js` | 0-100 score and confidence |
| `src/risk-manager.js` | Warning patterns and portfolio brakes |
| `src/decision-engine.js` | Entry and exit rules |
| `src/position-sizing.js` | How much to buy, cost gate |
| `src/simulator.js` | Simulated fills, fees, slippage, failures |
| `src/portfolio.js` | Accounting and profit allocation |
| `src/persistence.js` | Atomic, validated JSON storage |
| `src/reporter.js`, `src/telegram.js` | Reports and notifications |
| `src/replay.js` | Sample mode and backtest replay |
| `scripts/state-*.sh` | Save and restore the `bot-state` branch |

### Data sources (free, no API key)

| Source | Used for | Notes |
|---|---|---|
| [GeckoTerminal](https://docs.coingecko.com/docs/keyless-public-api) | New pools, prices, liquidity, volume, buyers/sellers | Keyless limit is roughly 5 calls a minute per IP. CoinGecko does not recommend keyless access for scheduled production use. Attribution required; their API terms apply. |
| [DexScreener](https://docs.dexscreener.com/api/reference) | Fallback prices and discovery | No unique buyer counts |
| [GoPlus](https://docs.gopluslabs.io/reference/response-detail-1) | Holders, mint/freeze authority, dangerous token powers | Creator share only when it names the creator; GeckoTerminal fills that gap |
| RugCheck | Optional extra (`useRugCheck`, off by default) | Returned `unable to generate report` for every token tested in late November 2026 |

GeckoTerminal and DexScreener have passed a live check. The GoPlus adapter is tested against a real
response; the others against sample responses. Run `npm run doctor` first. If a format has
changed, only the file in `src/adapters/` needs fixing. No Solana RPC is used.

### Scanner

Reads the newest Solana pools, keeps Pump.fun (`pump-fun`) and PumpSwap (`pumpswap`) ones younger
than `maxTokenAgeHours`, and remembers every mint in `seen-tokens.json` (the oldest are pruned
beyond `maxSeenTokens`). New tokens wait until `minAgeMinutes` old. Tokens that stay too small are
filtered out; one that later graduates to PumpSwap gets another look. Tokens rejected for severe
risk are never revisited.

### Analysis

| Component | Points | Based on |
|---|---|---|
| Liquidity | 25 | Pool reserve in USD |
| Volume | 20 | 1-hour volume |
| Buyer activity | 15 | Unique buyers, buy/sell balance |
| Holder distribution | 15 | Top 10, largest wallet, holder count |
| Momentum and age | 10 | 1-hour price change, age |
| Creator and wallet risk | 15 | Creator share, authorities, danger labels |

- **80+** eligible, **65-79** watchlist, below 65 rejected (all configurable).
- Missing data scores zero and lowers **confidence**. Buying also requires known top-10 share,
  creator share, mint authority and freeze authority.
- Severe flags reject immediately: rugged, active mint/freeze authority, large creator or whale
  holdings, liquidity collapse.
- Soft flags subtract points: sell pressure, repeated buying (possible wash or coordinated trades),
  volume spikes, buyer surges, linked wallets, clusters of identical balances.

These are heuristics. They cannot prove or rule out manipulation.

### Entry, sizing and exits

Buy only when eligible, observed at least twice, with fresh safety data, calm momentum and
acceptable estimated round-trip cost. Size starts at the $0.01 target and is scaled by score,
liquidity, risk, crowding and confidence, within $0.007-$0.02, at most $0.10 deployed, 10 positions,
2 new per run, 15 per day, and no repeat buys. At the defaults, $0.10 usually means fewer than 10
positions.

New entries stop after a 3% daily realised loss, or after a 10% drawdown. The drawdown stop can
last until you raise the limit or reset.

Exits, most urgent first: stop-loss (-25%), liquidity drop (40%) or unknown, severe risk, heavy
selling, trailing stop (25% below peak after +30%), full take-profit (+400%), partial take-profit
(half at +50%, half the rest at +150%), persistently low score, optional maximum holding time
(off), momentum fade (sells half once). Time alone never sells.

Stops are checked **only when the bot runs**. A price can fall far past -25% between runs, and the
sale happens at the price then observed.

### Simulation

- Fill price moves against you by base plus random slippage plus constant-product price impact.
- Platform and network fees are charged. Some transactions fail (5%) and still pay the network fee.
- Large sales fill partially; low liquidity or missing data blocks the sale.
- A position with no data for several runs is valued at **zero**. After `writeOffAfterMissedHours`
  without data it is written off as a loss. A position that cannot be sold (for example an emptied pool) is written
  off after `writeOffUnsellableAfterHours` (default 6), so it counts in the scorecard instead of sitting there.
- Randomness is seeded, so the same inputs give the same results.

### Accounting

Checked on every load and save:

```
cash + rent deposits + cost of open positions = starting balance + realised P/L
```

- **Realised** P/L comes only from completed sales, failures and write-offs.
- **Unrealised** P/L is what selling now would return, minus cost. It is not profit.
- **Gross** is price movement; **net** subtracts slippage, impact and fees.
- New realised profit above the previous high is split 50% reinvest, 30% protected reserve, 20%
  operating reserve. Reserves cannot be spent. Bookkeeping only.
- Changing `initialBalanceUsd` does nothing to an existing portfolio; reset to apply it.

## Configuration

Everything is in `config/settings.json`, validated at start (unknown or out-of-range settings stop
the bot). Main sections: `costProfiles`, `execution`, `discovery`, `enrichment`, `scoring`, `risk`,
`entry`, `sizing`, `exit`, `profitAllocation`, `http`, `sources`, `telegram`, `recording`.
Change one thing at a time and keep notes.

## State and safety

- Files are written atomically with a journal, validated on load, and never silently reset.
- A lock stops two local runs overlapping; GitHub runs use a concurrency group.
- State is pushed to `bot-state` without force. A stale run fails rather than overwrite.
- `bot-state` gains a commit per run. If the repository grows too large after months, download what
  you want to keep, delete that branch and the bot starts a new portfolio.

## First recommended paper test

1. `npm test`, `npm run sample`, `npm run doctor`.
2. In `config/settings.json` set `"recording": { "enabled": true, "retainDays": 7 }` and push.
3. Keep the `lab` profile and all other defaults for **7 days** without changing anything.
4. Then review: number of trades, realised P/L, the reality-check line, failed transactions,
   warnings, and why tokens were refused (run summaries).
5. Fetch the recordings (`git fetch origin bot-state` then
   `git archive origin/bot-state snapshots | tar -x -C /some/folder`) and replay them with one
   changed setting using `npm run backtest -- /some/folder/snapshots`.

Success for week one means correct, consistent behaviour, not profit. A handful of trades says
nothing about whether a strategy works.

## Backtesting

No reliable free historical dataset for new Pump.fun tokens is bundled. Replay uses snapshots your
bot recorded itself. It covers only tokens it tracked, at your run interval, with partly sparse
security data, and tuning on the same week will overfit. Test changes on later data.

## Known limitations

- Not real-time. New pools are sampled (about 40 per run by default), so most launches are missed.
- GitHub runners share IP addresses, so free APIs may rate-limit them.
- Many bonding-curve pools report no liquidity; the bot skips them, so it mostly trades graduated tokens.
- Price impact is an approximation, not the Pump.fun curve or PumpSwap math. Sandwich attacks,
  honeypot sell blocks and congestion are not modelled beyond random failures.
- Fee settings are fixed assumptions and PumpSwap fees vary by market cap.
- Without a SOL price the bot assumes a high one (`fallbackSolPriceUsd`), overstating fees.
- Holder data can include unlabelled pool or exchange wallets, causing false rejections.
- GoPlus lists only ten holders, so removing pools assumes the worst case for the unlisted ones.
- Creator share needs GeckoTerminal for many tokens, limited to 2 per run, so entries can take a few runs.

## Troubleshooting

| Symptom | What to do |
|---|---|
| No trades | Read the decisions in the report. Common: "still observing", "liquidity unavailable", "round-trip cost", "required safety data unknown". Do not loosen safety rules just to force trades. |
| `HTTP 429` warnings | Normal occasionally. If constant, run less often or lower `newPoolPages`. |
| `unable to generate report` | RugCheck is failing. Leave `useRugCheck` off. |
| `doctor` fails on one source | The service is down, blocking you, or changed format. Check its adapter. |
| "... is not valid JSON" / "failed validation" | Restore that file from an earlier `bot-state` commit, or run `reset-portfolio`. |
| "another run is active" | Delete `data/run.lock` if nothing is running. |
| State push fails | Another run saved first; the next run continues. Check workflow permissions if it repeats. |
| Schedule not firing | Workflow must be on the default branch and enabled; delays are normal. |
| No Telegram messages | Check both secrets, message your bot once, run `telegram-test`. |

Market data by GeckoTerminal and DexScreener. Security data by GoPlus.

## Update 6: no longer chasing spikes

- A coin is not bought when its price rose more than 10% in the last 5 minutes, more than 60% in the last hour, or is more than 40% above its own lowest recent level. These limits are first guesses, not proven values; the scorecard will show whether they help.
- New buys are tagged `no-chase-v1`, so the scorecard can show them separately from the older trades.
- Calls to the safety-data service are spaced 1.5 seconds apart, fewer per run (8), and missing facts are asked for again after 10 minutes instead of 5.
- The report calls a coin that could not be sold "written off" (not "sold"), and explains why the scorecard win rate can be lower than the win count.

## Update 7: impossible-price guard
- For coins it holds, the bot no longer believes an upward price that looks impossible (a jump of more than 20 times in one check, more than 1,000 times the buy price, a coin value over $2 billion, or a value far beyond the pool's money). It keeps the last believable price and prints a warning. Real drops are always believed.
- Finished trades with a gain of 100,000% or more are treated as bad data: they are listed in a warning in the report and left out of the scorecard and "best coin". History is never edited. Settings are in `sanity`.
