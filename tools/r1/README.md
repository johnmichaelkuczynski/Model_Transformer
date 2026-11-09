# R1 — Synthetic User Agent for Theory Transformer

R1 is an autonomous Playwright-driven beta-tester that exercises every function
of the Theory Transformer app end-to-end, captures raw evidence (network logs,
screenshots, HTML, judge critiques) of every interaction, and reports critical
invariant violations.

## Quick start

```bash
cd tools/r1
npm install
npx playwright install chromium    # one-time
ANTHROPIC_API_KEY=sk-ant-... PUBLIC_BASE_URL=http://localhost:5000 npm start
```

While running, open the live view: <http://localhost:7777>

## Smoke run (skip expensive functions)

```bash
SKIP_FUNCTIONS=12,13,21 npm start
```

Skips F10 batch (12), F10 fail-fast (13), and full provider parity (21).

## Environment variables

| Var | Default | Meaning |
|---|---|---|
| `PUBLIC_BASE_URL` | `http://localhost:5000` | Theory Transformer base URL |
| `ANTHROPIC_API_KEY` | *(required)* | R1 brain + judge |
| `ANTHROPIC_MODEL` | `claude-opus-4-7` | Model used for brain and judge |
| `HEADLESS` | `false` | Run Playwright headless |
| `TYPE_DELAY_MS` | `15` | Per-keystroke delay |
| `LIVE_VIEW_PORT` | `7777` | Live view HTTP port |
| `SKIP_FUNCTIONS` | `` | Comma list of function ids (e.g. `12,13,21`) |
| `F10_BATCH_DOMAINS` | `5` | Number of F10 domains to test |
| `F10_BATCH_TIMEOUT_MS` | `600000` | F10 batch timeout (10 min) |

## Output layout

```
runs/<ISO-timestamp>/
├── report.html              # Self-contained HTML report (open this)
├── failures.md              # CRITICAL VIOLATIONS + judge concerns
├── run-summary.txt          # Counts + coverage matrix
├── transcript.jsonl         # One JSON per interaction
├── network.log              # JSONL of every /api/* request+response
├── console.log              # Full stdout
├── screenshots/             # Numbered PNGs (3 per interactive step)
└── outputs/
    ├── instruction-sets-before.json
    ├── instruction-sets-after.json
    ├── f0/ … f10/           # Outputs per function id
    ├── cc-batch/             # skeleton/chunks/violations/interpretations
    ├── provider-comparison/  # Per-Zhi outputs
    ├── ui-scans/             # Invariant A captures
    └── fallback-chain/       # Invariant B Layer 1/2/3 outputs
```

## Exit codes

| Code | Meaning |
|---|---|
| 0 | Clean — no concerns, no violations |
| 1 | Judge concerns raised |
| 2 | Critical invariant violations |
| 3 | Harness sanity failed |

## What R1 checks (the seven invariants)

- **A** — Zhi labels never reveal provider identity (no `Zhi N (...)` patterns, no `OpenAI/Anthropic/Grok/DeepSeek/xAI/Claude` strings near Zhi labels).
- **B** — 5-layer instruction fallback chain: user > subfunction DB > main DB > hardcoded > generic.
- **C** — `<<<SEPARATOR>>>` dual-input parsing works (F2, F3, F5, F6).
- **D** — F10 Cross-Chunk Coherence three-pass architecture (skeleton → chunks → stitch).
- **E** — F10 fail-fast: missing presets throw MissingPresetError, never silent fallback.
- **F** — All 11 function ids F0–F10 reachable and producing output.
- **G** — Function-key normalization consistent across label variants.

See the spec in `attached_assets/` for full details.
