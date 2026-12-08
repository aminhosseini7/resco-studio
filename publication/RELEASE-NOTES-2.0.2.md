# RESCO Studio 2.0.2 — research software
Browser-based LP/MILP for renewable material supply networks and chronological energy planning, including Data Hub, GIS, risk analysis and research-record exports. HiGHS 1.16.0, schema 2.

- Runtime hotfix: initialize the solver from verified WASM bytes without an additional raw-WASM download; preserve worker/session resilience.
- All 15 portable regression groups passed in the preparation environment. Owner-observed browser examples: location 260 CU; biomass 36771.300661 USD; Canberra 1391378.147 AUD (48 hours), all gap 0%; risk 30 optimal samples; research-record digest verified.
- No new runtime code changes in this publication preparation. Offline reload and project recovery were not verified; live external APIs and industrial validation remain open. Synthetic engineering parameters are not measured plant data.
- See publication/ONLINE-ACCEPTANCE-2.0.2.md and tests/README.md. Cite the exact version and dataset. Public release and license require owner approval before using these notes.
