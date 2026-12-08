# Mathematical verification addendum — software 1.5.3

The original mathematical specification (1.5.0) is included unchanged alongside this addendum. It remains the primary detailed description of the formulations. This addendum documents the evidence for the current runtime, rather than implying that every equation has been formally verified. The runtime is unchanged from the supplied 1.5.3 archive.

## Matrix-level solver comparison

`tests/previous/independent.mjs` captures the actual CSR problem, bounds, variable types and objective offset at each HiGHS call. `tests/cbc_compare.py` converts CSR to CSC and invokes native CBC 2.10.12 with minimization, zero requested MIP gap and a 60-second per-call time limit. Unbounded bounds are represented by ±1e100 for this small-valued test suite. Integer types 0 and 1 are accepted. The comparison independently recomputes cᵀx + offset, the row and column residuals, and integer residuals. Objective comparison uses max(1e-5, 1e-8 |reference|); feasibility uses 2e-6 + 1e-9 max(|lhs|, |rhs|). 56 optimal and one infeasible case agreed. One zero-row LP had a CBC interface discrepancy; CLP 1.17.10 reports dual infeasibility and the explicit feasible ray x=t gives objective −t. The raw disagreement remains visible in `cbc-results.json`. Do not describe this as CBC 58/58.

The maximum absolute difference over the 56 optimal objectives was 2.3283064365386963e-10; maximum absolute primal violation was 3.637978807091713e-12; maximum integer violation was 1.1102230246251565e-16. These are comparisons across objectives with different physical units; do not infer universal solver precision. Cross-solving one model cannot identify a missing constraint that both solvers receive.

## Independent policy enumeration

For the two-facility cases let m be a mask of open facilities, F(m) the summed one-time costs and Q(m,d) the least variable-cost dispatch respecting capacity. Calculate Q by filling open facilities in ascending marginal-cost order; infeasible masks have infinite cost. For each feasible mask, the expected-cost policy minimizes F(m)+Σπs Q(m,ds), and the finite minimax policy minimizes F(m)+max_s Q(m,ds). In the supplied equiprobable two-leaf case, the default 95% CVaR tail consists entirely of the more costly leaf, so the risk-only objective equals its cost. For the Γ=1 cost-deviation example, A's two route exposures share the same throughput; the maximum unit exposure applies to A, and B has no exposure. The independent oracle enumerates masks and uses adjusted marginal costs.

For irreversible multistage investment, define V(t,H,m) for information node H and prior mask m. Let p(H) be unconditional node probability, d(H) its demand, and H' its children. Enumerate supersets m' of m:

$$V(t,H,m)=\min_{m'\supseteq m}\{p(H)[F(m'\setminus m)+Q(m',d(H))]+\sum_{H'}V(t+1,H',m')\}.$$

The leaf continuation is zero. For a shared design across all scenarios, enumerate a single non-decreasing mask sequence over all periods, and weight each scenario's dispatch cost. These are independent finite oracles for the two-facility, no-storage, unit-yield cases, not general algorithms for arbitrary networks. `policy-oracle.json` records 200, 260, 260, 300, 262.5 and 270, all matching RESCO. The adaptive policy value in the example is 7.5 CU lower than the shared policy; this is instance-specific.

## Independent chronological formulation for Canberra

Use 48 one-hour periods, PV capacity P, wind capacity W, battery capacity B; all additions are nonnegative, bounded by 5, 8 and 12 respectively. The cost is 650000P+1200000W+240000B AUD. For the specific case there are no variable costs, no existing capacity, no initial stock, no minimum terminal stock above zero, no hydrogen or ammonia loads, and no links. Land use imposes 2P≤30. The weather CSV contains GHI and 10m wind speed; the independent script computes PV availability as min(1,0.8GHI/1000) and wind speed at 80m as v10×8^0.14. The cubic curve uses cut-in 3, rated 12 and cut-out 25 m/s. All reconstructed profiles were compared to those in the supplied JSON.

Let generation gP,t and gW,t satisfy 0≤gP,t≤aP,t P and 0≤gW,t≤aW,t W. This eliminates explicit nonnegative curtailment algebraically. Let charge c_t, discharge q_t, stock I_t, and binary mode u_t satisfy c_t≤2u_t, q_t≤2(1−u_t), 0≤I_t≤B. Impose

$$g_{P,t}+g_{W,t}+q_t-c_t=D_t,$$

$$I_t=0.9998 I_{t-1}+0.94c_t-q_t/0.94,\quad I_0=0.$$

The reduced MILP has 291 variables (48 binary) and 337 rows. It is generated independently from raw data, not from RESCO's exported matrix. All three demand scenarios match objectives within 2.33e-10 AUD, and all three installed capacities within 1.12e-14 in their respective units. Raw outputs appear in `tests/canberra-independent.json`. This validates the stated bounded 48-hour example, not a full-year design, all energy-model features or real plant performance.

## Source and claim map

| Scientific area | Primary implementation | Evidence in this package | Remaining limitation |
|---|---|---|---|
| Material balance, activation, inventory | network-model.mjs | 2,000 enumerated locations, multi-product/two-period analytical test, CBC matrix comparison | No exhaustive formal proof |
| Robustness, stochastic policies, CVaR | network-model.mjs; uncertainty.mjs | six independent finite-policy oracles, CBC comparison | Selected scenario trees only |
| Cost–GHG trade-offs | optimizer.mjs | Pareto benchmark and exported solver matrices | Sampled frontier, not all efficient points |
| Energy capacities and dispatch | energy-model.mjs | independently reconstructed Canberra and CBC cases for hydrogen, ammonia, wind and storage | Separate formulation only for Canberra |
| Finance and environmental screening | economics.mjs; impact-screening.mjs | existing example/edge evidence | Separate industrial and lifecycle validation needed |
| Solver delivery and UI | engine-download.mjs; app.mjs; worker.mjs; sw.js | previous 1.5.3 tests included as historical evidence | browser/host end-to-end not newly executed |

No change is made to the release version or runtime. The original manual may contain historical 1.5.0 observations; those are not newly performed browser tests.
