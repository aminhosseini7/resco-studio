# RESCO Studio 1.5.3

Browser-based research environment for renewable supply-chain design and chronological energy planning. This **private review package** is not a new runtime release, an approved open-source release, a published archive or an accepted paper.

Live demonstration: [RESCO Studio](https://amin-hosseini.ir/tools/resco/). The demonstration remains separate from this proposed research repository.

## Run locally

Extract the repository, open a terminal in its root, and run `python serve.py` (Windows: `py serve.py`). Open http://127.0.0.1:8765/tools/resco/. Python 3 is only a local static server; calculations run in the browser. A modern browser supporting WebAssembly, module workers, IndexedDB and compression streams is needed. No mandatory paid service. The full solver is included. The application retains the original deployment paths and previous version assets. External academic/profile links intentionally reference the parent website.

For a first test select Facility Location Benchmark: objective 260, relative MIP gap 0%. See [user manual](tools/resco/documentation/RESCO_User_Manual.md), [Persian quick start](tools/resco/documentation/QUICK-START-1.5.3-FA.md), [scientific limitations](tools/resco/documentation/LIMITATIONS.md) and [mathematical formulation](tools/resco/documentation/RESCO_Mathematical_Model.md).

## Reproduce tests

With Node.js 22 and Python 3, run `python verify.py` (Windows: `py verify.py`). This checks every file in the package manifest and executes reference, edge, analytical, randomized, UI shim, network and service-worker simulation tests. It does not run a real browser, verify a public server, or run the separate CBC/CLP checks. For additional validation see [tests/README.md](tests/README.md). Historical logs are evidence from earlier preparation, not fresh test results.

## Research materials

- [Mathematical validation addendum](mathematics/VALIDATION-ADDENDUM-1.5.3.md)
- [Manuscript draft](paper/paper.md) (not submitted)
- [Citation metadata](CITATION.cff) (no DOI yet)
- [Industrial validation protocol](industrial-validation/PROTOCOL.md) (no industrial validation completed)
- [Persian release instructions](START-HERE-FA.md)

## Rights and release status

The owner's approval, rights review and author review are pending. [LICENSE-MIT-DRAFT.txt](publication/LICENSE-MIT-DRAFT.txt) is a proposed license, not an active license or permission to distribute. Third-party code retains its upstream notices and licenses in `tools/resco/src*/vendor/`. Example data include synthetic inputs and attributed NASA POWER weather. Check redistribution permissions and all citations before public distribution. The inherited `THIRD_PARTY_NOTICES` references an absent `benchmarks/payload.json`; the current engine manifests and the package checksums are included instead. Do not treat the draft paper as human-verified. See [release checklist](publication/OWNER-REVIEW.md). No new DOI or public repository is asserted.
