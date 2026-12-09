---
title: 'RESCO Studio: Browser-based optimization of renewable supply chains and chronological energy networks'
tags:
  - JavaScript
  - WebAssembly
  - supply chain network design
  - renewable energy
  - mathematical optimization
  - stochastic programming
authors:
  - name: Amin Hosseini
    affiliation: 1
affiliations:
  - name: 'Affiliation to be confirmed by the author before submission'
    index: 1
date: 9 December 2026
bibliography: paper.bib
---

# Summary

RESCO Studio is a browser-based research environment for constructing and solving mathematical models of renewable-resource supply chains and energy systems. A researcher can describe sources of raw materials, candidate processing facilities, transport routes, products, storage and demand through structured tables. The software determines which facilities to build, which routes to use, and how materials should move across a planning horizon. A separate chronological energy workbench represents electricity, hydrogen and ammonia, including renewable generation, conversion, transmission and storage. Models are solved locally through a WebAssembly build of HiGHS [@highs]. The application exposes solution status, objective values, primal validation, and model exports. It is designed to support teaching, reproducible methodological experiments and early-stage network planning rather than detailed industrial design or engineering certification.

# Statement of need

Research in sustainable supply-chain design frequently combines location, capacity and operational decisions with environmental indicators and uncertainty. Reproducing an optimization experiment can require writing a formulation, configuring a solver, translating input spreadsheets, and implementing independent solution checks. These steps can be barriers in teaching and in collaborative research when participants have different programming environments. The motivating work by @hosseini2025 examines energy-aware agricultural supply-chain network design under uncertainty; RESCO Studio is a broader implementation environment, not a claimed reproduction of that article's full formulation. It aims to let researchers specify bounded physical networks, inspect the implied mathematical model, compare policies under alternative assumptions, and exchange self-contained inputs without sending project data to a computational service.

The target users are operations research students, supply-chain researchers and energy-system modelers conducting methodological or preliminary planning studies. In addition to deterministic linear and mixed-integer linear models, the software offers finite-scenario two-stage and multistage stochastic models, finite-scenario minimax cost, a static budget of unit-cost deviations, expected-cost/CVaR trade-offs, and sampled cost–greenhouse-gas trade-offs. These methods draw on established optimization concepts [@bertsimas2004; @rockafellar2000; @mavrotas2009], rather than introducing new mathematical algorithms. A separate financial calculator evaluates user-supplied annual cash flows; its discounting is not implicitly applied to every network objective.

# State of the field

Existing tools address important overlapping problems. PyPSA is an established Python environment for power-system and multi-carrier energy modeling [@brown2018]. OSeMOSYS offers a framework for open energy-system planning [@howells2011]. Those tools provide mature modeling capabilities and are preferable for problems that need their specific network representations, extensive workflows or energy-system communities. RESCO Studio does not aim to reproduce their full capabilities, including detailed electricity power-flow models. Nor does it replace a general algebraic modeling language for arbitrary optimization research.

The rationale for this separate application is the combination of material supply-chain network construction, explicit scenario-policy exploration, a bounded chronological energy model, and direct local browser execution using a single table-oriented interface. In particular, the browser interface removes the need to install a separate programming language and solver for the bundled examples. The application favors inspectable inputs and small, reproducible research cases over unrestricted extensibility. No claim of computational superiority or unique mathematical novelty over the related tools is made.

# Software design

The architecture separates data validation, sparse mathematical model generation, solver invocation, and solution auditing from presentation. The application accepts structured project JSON, supports tabular interchange, and can export a linear programming representation. Network formulations conserve material by node, product and period; facility activation and capacity constraints couple investment and operational decisions. The stochastic model shares investment variables between scenarios, whereas the multistage formulation imposes equality of decisions at nodes with the same observed history. The energy workbench represents a distinct chronological planning problem with explicit carrier balances, weather-dependent generation limits, storage losses and efficiency, and conversion stoichiometry. These models are finite-dimensional and use declared assumptions and system boundaries.

HiGHS runs inside a web worker for the browser application, limiting interference with interface interactions. Versioned module paths, compressed engine chunks, SHA-256 checks and locally stored completed chunks support interrupted downloads. An approved local WASM file can also be imported. These choices reduce avoidable transfers and preserve the same numerical engine; they cannot remove network bandwidth constraints or guarantee persistent browser storage. The initial acquisition of the application is still necessary. Local execution is a design property, not a comprehensive third-party security assessment.

The software reports native termination and, where applicable, incumbent and bound information. Independent primal checks reconstruct the objective and test bounds, row feasibility and integer deviations. Sampled Pareto points are not represented as an exhaustive exact frontier. The models use simplified planning-scale energy physics and illustrative engineering inputs; they do not establish power-system stability, field reliability or bankability.

# Research impact statement

The earlier version 1.5.3 validation bundle provides executable examples and comparison scripts; these historical experiments are distinguished from the new tests of v2.0.2 below. A seeded set of 2,000 two-facility location instances matched an enumerative oracle, including 860 infeasible cases. In a new cross-solver study, 56 optimal matrices and one infeasible matrix agreed with CBC [@cbc]; one unconstrained unbounded LP received a discrepant CBC interface status and was independently confirmed as unbounded using CLP and an analytical certificate. The maximum absolute objective difference among the 56 optimal comparisons was 2.33e-10 in their respective model units. Six additional finite-policy calculations independently matched expected-cost, robust-cost, CVaR, budgeted-cost, multistage and shared-investment results. These tests provide complementary evidence: cross-solving a generated matrix checks numerical agreement, while separate enumeration checks selected model semantics.

A second independent formulation reconstructs the supplied 48-hour Canberra planning example from its bundled weather CSV and illustrative parameters. At 80%, 100% and 120% of base demand, CBC reproduced RESCO's objective and installed solar, wind and battery capacity. Weather observations are attributed to NASA POWER [@nasapower]; they were not independently downloaded during this audit. The demonstration does not include measured industrial loads or calibrated capital costs. Scripts and input data accompany the report. No independent user adoption, published study using this exact software version, or full-year industrial validation is claimed. The immediate scholarly contribution is a set of inspectable workflows and evidence that researchers can reproduce and extend.

# AI usage disclosure

Generative AI assistance was used in implementation, refactoring, documentation, test development and manuscript drafting. ChatGPT (GPT-6.2) assisted with the present validation and manuscript package; the author must confirm the exact tools and versions used in earlier stages. Verification in this preparation included executable regression tests, numerical cross-checks with CBC and CLP, and analytical oracles. Before submission, the human author must personally verify the software, test evidence, manuscript, licensing and authorship, and confirm their role in primary design decisions. This draft does not assert that the required human review has already occurred.

# Acknowledgements

The work uses HiGHS and its JavaScript/WebAssembly wrapper, and the independent validation uses COIN-OR CBC and CLP. Weather data are attributed to the NASA Langley Research Center Prediction Of Worldwide Energy Resources project. Funding, affiliations and contributor acknowledgements remain subject to author confirmation. The v2.0.2 software archive was published in Zenodo on 8 December 2026: https://doi.org/10.5281/zenodo.24982147 [@resco2026].


## Version 2.0.2 validation and limitations

The 2.0 series extends the workflow with annual chronological energy planning, a sourced data register, a geographic network editor, seeded risk studies, and a cross-module research-record export. The 2.0.0 candidate was rechecked against CBC and CLP; the 2.0.2 reliability update preserves the mathematical model and raw WASM engine and initializes from verified bytes. All fifteen portable test groups passed again during the post-publication audit of the local v2.0.2 package with its DOI documentation patch (1,100 manifest entries verified). The owner demonstrated the versioned live page: facility location objective 260 CU, biomass objective 36771.300661 USD, and Canberra objective 1391378.147 AUD over 48 hours, each with reported zero relative MIP gap. A separate thirty-scenario synthetic biomass risk study completed with optimal solutions and full service for all samples. An exported research-record digest was independently recomputed with the software verification function. This is observed browser acceptance of selected examples, not an independent comprehensive browser test. Project recovery and full offline execution were not verified, and live data integration and measured industrial validation remain open. All costs and risk assumptions in the examples are illustrative. The record combines separately scoped analyses and does not assert a coupled physical model.

# Post-publication benchmark extension

The OR-Library cap71 instance from the problem collection associated with @beasley1988 provides a published reference for a 16-warehouse, 50-customer facility-location model [@orlibcap]. We transcribed the numerical instance from the primary public text file because direct file retrieval was unavailable in the execution environment. The costs of allocating an entire customer demand were divided by that demand to obtain unit transport costs; warehouse opening was represented through facility activation and unit-yield processing with no added costs. The underlying formulation permits split deliveries. The original capacity of each warehouse equals total system demand (58,268), so this instance alone does not stress binding capacities. The reference objective 932,615.750 was recovered exactly in RESCO (914 columns, 930 rows), with zero reported relative MIP gap and a passed primal audit. The original dataset has not been independently byte-verified against a fresh download; the transcription should be checked before redistribution.

To test binding capacities and infeasibility, three explicitly modified cases replace every warehouse capacity by 20,000, 10,000, or 3,000 units. The first two obtain objectives 932,615.750 and 940,973.6375; the third is infeasible since combined capacity is 48,000, below demand. An independently constructed standard mixed-integer formulation (816 variables, 66 constraints), solved by CBC 2.10.12, agrees in status and objective for all four cases. The three modified cases are sensitivity experiments, not additional published benchmark results. In the Dantzig transportation example as documented by GAMS [@gams_transport], RESCO and a separately constructed CBC model both obtain 153.675 thousand USD, equal to the documented optimum. Across these five network experiments, the maximum absolute objective difference for optimal cases is approximately 1.16e-10 in the respective model units. The acceptance tolerance was 0.001 objective units, with status and primal feasibility checks. The GAMS case is continuous LP; the RESCO interface does not report a MIP gap for it.

The previously bundled Canberra 48-hour weather case was also recomputed at 90%, 110%, and 150% of its illustrative base demand. RESCO objectives were AUD 1,252,240.3324, 1,530,515.9618, and 2,087,067.2206. All three were optimal with zero reported relative MIP gap and a passed audit; the independently reconstructed reduced CBC model (291 variables, 337 constraints) matched objectives within AUD 0.01 and all three installed capacities within 1e-6 of their model units. The maximum objective difference was approximately 1.40e-9 AUD. The historical weather profile is bundled and attributed to NASA POWER; no fresh source download, measured electricity demand, or field-calibrated engineering costs were obtained. These are numerical replication and sensitivity tests, not evidence of realized industrial savings or predictive validity. All results and scripts are provided in the post-publication validation supplement; they are not asserted to have been part of the immutable v2.0.2 Zenodo archive.

The software archive is published; rights review, human verification, evidence of independent research use, and eligibility for journal submission remain pending. This document is not submitted or accepted.

# Version 2.0.4 offline stability extension

The v2.0.4 runtime moves offline download orchestration from the service worker to the foreground page, with bounded parallelism, per-file retries and verified cache reuse. It retains the mathematical model modules and raw HiGHS 1.16.0 WASM bytes. On 9 December 2026 the owner reported acceptance on Microsoft Edge: the initial attempt reported two failed engine chunks; retry produced 139/139 verified resources. After network disconnection, the owner confirmed ordinary page reload, Facility Location optimization (260 CU, zero relative MIP gap), and browser restart with saved-project recovery and optimization. The browser build, OS build, and detailed final output logs were not supplied. These are owner-reported acceptance observations, not independent multi-browser verification. Portable tests are documented separately. Online preparation and live data services still require connectivity. The v2.0.2 DOI is historical; v2.0.4 was archived on 9 December 2026 at https://doi.org/10.5281/zenodo.25009899 [@hosseini_resco_204]. No industrial or peer-review certification is inferred.

# References
