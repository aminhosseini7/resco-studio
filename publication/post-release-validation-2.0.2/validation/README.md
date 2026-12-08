# Reproduction steps

Dependencies: Node.js 22; Python 3 with NumPy and SciPy; COIN-OR CBC shared library (`libCbcSolver.so.3`, Debian package `coinor-libcbc3`, 32-bit CoinBigIndex). Tested with Node 22.16.0 and CBC 2.10.12 in Linux. Obtain the exact v2.0.2 release, extract it outside the live working tree and set `SRC` to its absolute `tools/resco/src-2.0.2` directory. Do not replace the official release tag.

```sh
# Linux shell, run from this validation directory
SRC=/absolute/path/to/resco-studio/tools/resco/src-2.0.2
node reproduce.mjs "$SRC" /path/to/official/cap71.txt
python independent.py
node canberra-reproduce.mjs "$SRC"
python canberra_independent.py "$SRC/../datasets/energy" canberra-resco.json > canberra-cbc.json
```

For this public documentation supplement, the second argument to `reproduce.mjs` is required: obtain the original source file separately. Raw OR-Library data and derived model inputs are deliberately not included. Confirm the rights and original numeric identity before sharing the source or any derived inputs. The script writes `cases.json`, `project-0.json`, `project-4.json` and `resco-results.json` here. `project-0.json` and `project-4.json` are importable structured model inputs (check rights before public redistribution of the OR instance). Compare objective/status rather than exact flow choices where optima are nonunique. For the cap71 reference, tolerance = 0.001 CU; same for CBC comparison and GAMS thousand-USD objective. Canberra tolerances = 0.01 AUD and 1e-6 capacity units. Status and primal checks required; time measurements are local only, not performance comparisons. The full regression output is included separately.

The independent formulations use source numbers, not exported RESCO matrices. The CBC helper is reused from the existing project validation bundle. These tests concern model equivalence and numerical correctness, not field validity, production performance or security certification.
