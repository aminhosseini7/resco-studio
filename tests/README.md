# Reproduction guide

Run from repository root. Paths below are relative; on Windows use `py` for Python. The core test runner `python verify.py` uses the original scripts under `tests/previous/` and checks the full release regression output against the recorded reference. It also invokes randomized, analytical, edge, engine, UI-shim and service-worker simulations. It does not verify browser behavior. Historical results under `tests/` are retained as evidence.

Additional independent checks (Linux, Python NumPy/SciPy, COIN-OR shared libraries CBC and CLP, compatible 32-bit CoinBigIndex ABI):

```sh
mkdir -p local-results
node tests/previous/independent.mjs "$PWD/tools/resco/src-1.5.3" local-results/matrices.jsonl
python tests/previous/compare.py local-results/matrices.jsonl
python tests/cbc_compare.py local-results/matrices.jsonl local-results/cbc.json
python tests/clp_check.py
node tests/previous/canberra.mjs "$PWD/tools/resco/src-1.5.3" > local-results/canberra.json
python tests/canberra_independent.py tools/resco/datasets/energy local-results/canberra.json
node tests/policy-wasm.mjs "$PWD/tools/resco/src-1.5.3" > local-results/policy.json
python tests/policy_oracle.py tools/resco/datasets local-results/policy.json
```

CBC's unconstrained unbounded LP discrepancy is documented; CLP and analytical reasoning identify the correct status. Review each result; matching matrix solves are not a proof of all model formulations. Browser integration requires a separate real browser test; the previous Chromium attempt was blocked. Logs with timings vary by system.

## 1.6.0
Run `python verify.py` for current portable regression, annual and public teaching examples. The commands above intentionally target 1.5.3 historical independent experiments. See `results-1.6.0` for actual new logs.

Version 1.9.0: `node tests/risk-lab.mjs "$PWD/tools/resco/src-1.9.0"` tests deterministic random draws, empirical tails, rank ties, network risk and outage policy with real HiGHS, simple NPV analytical oracles and Pareto dominance. Results are synthetic. See `tests/results-1.9.0/`.

## Version 2.0.0
Run `python verify.py` from the repository root. New research-record checks test a real benchmark solve, redaction by default, missing results, HTML escaping, digest verification and watchdog budgets. Current cross-solver matrices and results are under `results-2.0.0/`. Reproduce with `node tests/previous/independent.mjs tools/resco/src-2.0.0 matrices.jsonl` followed by `python tests/cbc_compare.py matrices.jsonl cbc-results.json` and `python tests/clp_check.py` (native COIN-OR libraries and Python scipy/numpy required). Browser and live API checks remain blocked. Earlier logs are historical.

## Version 2.0.4
`python verify.py` runs the historical 2.0.2 suite and a separate 2.0.4 suite. `python tests/release-2.0.4/run.py` runs only the latter, including the foreground download and service worker simulation. Results are portable Node tests, not independent browser tests.
