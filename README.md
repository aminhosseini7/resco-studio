# RESCO Studio 2.0.4 — offline stability scientific release

Browser-based research environment for renewable supply-chain design and chronological energy planning. The v2.0.4 release is archived in Zenodo (9 December 2026); v2.0.2 remains archived separately (8 December 2026). This documentation update does not change the archived release or runtime and does not constitute an accepted paper.

Live recommended build: [RESCO Studio 2.0.4](https://amin-hosseini.ir/tools/resco/v2.0.4/). Owner-reported Edge acceptance on 9 December 2026 includes offline reload, benchmark solve, browser restart and project recovery after verifying 139/139 resources. [Evidence and limitations](publication/OFFLINE-ACCEPTANCE-2.0.4.md). The v2.0.4 archival DOI is https://doi.org/10.5281/zenodo.25009899. Historical [v2.0.2 demo](https://amin-hosseini.ir/tools/resco/launch-2.0.2.html). Selected owner-observed online examples passed; see [online acceptance evidence](publication/ONLINE-ACCEPTANCE-2.0.2.md). The live demonstration remains separate from the research repository.

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25009899.svg)](https://doi.org/10.5281/zenodo.25009899)

**Current v2.0.4 DOI:** [10.5281/zenodo.25009899](https://doi.org/10.5281/zenodo.25009899) · [GitHub release v2.0.4](https://github.com/aminhosseini7/resco-studio/releases/tag/v2.0.4)

**Historical v2.0.2 DOI:** [10.5281/zenodo.24982147](https://doi.org/10.5281/zenodo.24982147) · **All versions:** [10.5281/zenodo.24982146](https://doi.org/10.5281/zenodo.24982146) · [GitHub release](https://github.com/aminhosseini7/resco-studio/releases/tag/v2.0.2)

## Update the research repository

The main branch may contain documentation updates made after the archived tag. Use the tagged release or its DOI for exact reproduction. Extract all contents into the cloned `resco-studio` repository, including `.github`, and commit/push using GitHub Desktop. See [Persian step-by-step instructions](START-HERE-FA.md). The website repository remains separate; uploading here does not deploy the live demo. The package manifest is a release snapshot and must be updated after intentional file changes.

## Run locally

Extract the repository, open a terminal in its root, and run `python serve.py` (Windows: `py serve.py`). Open http://127.0.0.1:8765/tools/resco/v2.0.4/. Python 3 is only a local static server; calculations run in the browser. A modern browser supporting WebAssembly, module workers, IndexedDB and compression streams is needed. No mandatory paid service. The full solver is included. The application retains the original deployment paths and previous version assets. External academic/profile links intentionally reference the parent website.

For a first test select Facility Location Benchmark: objective 260, relative MIP gap 0%. See [user manual](tools/resco/documentation/RESCO_User_Manual.md), [Persian quick start](tools/resco/documentation/QUICK-START-1.5.3-FA.md), [scientific limitations](tools/resco/documentation/LIMITATIONS.md) and [mathematical formulation](tools/resco/documentation/RESCO_Mathematical_Model.md).

## Reproduce tests

`python verify.py` now runs the archived baseline and the v2.0.4-specific portable checks. See [v2.0.4 test evidence](tests/release-2.0.4/results.txt).

With Node.js 22 and Python 3, run `python verify.py` (Windows: `py verify.py`). This checks every file in the package manifest and executes reference, edge, analytical, randomized, UI shim, network and service-worker simulation tests. It does not run a real browser, verify a public server, or run the separate CBC/CLP checks. For additional validation see [tests/README.md](tests/README.md). Historical results remain version-specific; current results are under tests/results-2.0.2.

## Research materials

- [Mathematical validation addendum](mathematics/VALIDATION-ADDENDUM-1.5.3.md)
- [Manuscript draft](paper/paper.md) (not submitted)
- [Citation metadata](CITATION.cff) (v2.0.4, published)
- [Industrial validation protocol](industrial-validation/PROTOCOL.md) (no industrial validation completed)
- [Persian release instructions](START-HERE-FA.md)

## Rights and release status

The owner has approved the MIT license for original RESCO software code, as recorded in [LICENSE](LICENSE) and [LICENSE-SCOPE.md](LICENSE-SCOPE.md). Third-party components, data, separate documentation and manuscripts are not blanket-relicensed. Preserve upstream license texts and source attributions. The archived v2.0.2 Zenodo record reports CC BY 4.0; it is not altered by this change. See [rights inventory](publication/RIGHTS-INVENTORY.md) and [v2.0.4 release checklist](publication/OWNER-REVIEW-2.0.4.md). The inherited `THIRD_PARTY_NOTICES` describes the historical vendor build; the current engine manifests and package checksums are included. External redistribution permissions and human manuscript review remain open. The v2.0.4 Zenodo record reports MIT; see LICENSE-SCOPE.md for exclusions. Version DOI: https://doi.org/10.5281/zenodo.25009899.

## 1.6.0
[Research guide](tools/resco/documentation/RESEARCH-1.6.0.md) · [Persian report](REPORT-1.6.0-FA.md) · [External validation backlog](industrial-validation/SOURCE-REGISTER-1.6.0.md). The optional historical-weather endpoint is intended for non-commercial use; real API and browser verification remain open. Historical version status only.

## 1.7.0 Data Hub
[Data Hub guide](tools/resco/documentation/DATA-HUB-1.7.0.md). Adds opt-in World Bank WDI and Open-Meteo elevation clients, portable validated snapshots, explicit local registry, and referenced cost assumptions. ATB/IPCC factors are manually registered; live API/CORS and browser acceptance are pending. See REPORT-1.7.0-FA.md. Historical reports and manuscript remain version-specific.

## 1.8.0 GIS and Network Designer
[GIS guide](tools/resco/documentation/GIS-1.8.0.md) · [Persian report](REPORT-1.8.0-FA.md). Offline Natural Earth land backdrop, geographic node editor with explicit commit and undo, directed route creation, selected product/period/scenario flow overlay, and opt-in transfer to Data Hub. No turn-by-turn routing. Browser acceptance is pending.

## 1.9.0 Risk Lab
[Guide](tools/resco/documentation/RISK-LAB-1.9.0.md) — seeded synthetic network Monte Carlo with fixed or adaptive investment, single-route outage, conditional audited cost statistics, independent financial NPV simulation, rank sensitivity, Pareto comparison, and local JSON/Markdown export. No calibrated distributions, no industrial validation, no live browser confirmation.

## 2.0.0 — research record and reliability
See [research record guide](tools/resco/documentation/RESEARCH-2.0.0.md), [historical release report](REPORT-2.0.0-FA.md), and [publication checklist](publication/RELEASE-2.0.0-FA.md). This historical candidate is not a certified industrial product.

## 2.0.1 — worker reliability hotfix
See [incident report and instructions](REPORT-2.0.1-FA.md). Offline shell installation is explicitly requested in solver controls to avoid competing with the first solve. The verified solver remains available in the same worker after successful preparation; storage failure permits session-only use.

## 2.0.2 — local WASM initialization
[Persian diagnosis and release notes](REPORT-2.0.2-FA.md). Compile verified bytes and use the wrapper instantiation hook; no second network fetch of raw WASM during initialization. All 15 portable test groups passed again. Owner-observed online benchmark, biomass, energy, risk and research export succeeded. Recovery and complete offline reload remain unverified. See [publication guide](publication/RELEASE-2.0.2-FA.md).

## 2.0.4 — offline stability

See [release notes](publication/RELEASE-NOTES-2.0.4.md), [owner acceptance](publication/OFFLINE-ACCEPTANCE-2.0.4.md) and [offline guide](publication/OFFLINE-GUIDE-2.0.4.md). The versioned runtime is byte-identical to the supplied website patch; the previous published tag must not be changed.
