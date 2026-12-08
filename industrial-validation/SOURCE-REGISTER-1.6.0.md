# External research reproduction backlog — not passed tests

The five numerical teaching instances in `tests/published-examples.mjs` reproduce three AMPL and two PuLP examples, not five independent papers or real industrial cases. The following sources are candidates for formal validation; no data or result from these five has been represented as reproduced. External data downloads were unavailable (DNS); mapping and domain review remain necessary.

| Candidate | Source | Required work |
|---|---|---|
| Capacitated warehouse location | https://www.brunel.ac.uk/~mastjjb/jeb/info.html — Beasley OR-Library | Obtain original instance + reference objective, verify split vs single-source formulation, convert capacities and unit costs, independently check. |
| Single-node renewable capacity expansion | https://docs.pypsa.org/v1.0.5/examples/capacity-expansion-planning-single-node/ | Pin input data and model commit; align storage cyclicity, hydrogen conversion, cost annualization, unmet-demand policy; restrict to equivalent technology subset. |
| Open-model intercomparison | https://doi.org/10.1088/2753-3751/ade548 | Obtain harmonized dataset, identify a tractable common scenario; account for fossil generation, policies and constraints unsupported by RESCO. |
| GenX capacity expansion / Benders | https://zenodo.org/records/12724093 | Select published regional instance and subset; verify rights, horizons, generator assumptions and solver tolerances. |
| Renewable sizing and connection capacity | https://zenodo.org/records/14642109 | Obtain raw data and results; map solar, wind, storage and transmission/connection capex, note unsupported capacity decisions. |

Acceptance: primary data and license recorded; checksum; versioned inputs; mathematical mapping; independently solved expected outcome; tolerance declared before comparison; all discrepancies reported. A reduced or modified model is not a reproduction of a full study. Obtain genuine plant observations separately with owner permission.
