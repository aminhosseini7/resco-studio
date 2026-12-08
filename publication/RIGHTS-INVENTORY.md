# Preliminary rights inventory — owner review required
This is a file-level inventory, not a determination of copyright ownership or legal clearance.

| Material | Observed basis / action |
|---|---|
| Original RESCO code and manuals | Proposed MIT for original code; owner must approve rights, attribution and scope. |
| HiGHS 1.16.0 / highs-js | MIT notices adjacent to each vendored engine, additional HiGHS third-party notices in current vendor/licenses. Preserve these files. |
| Natural Earth geographic background | Attribution and public-domain source statement in THIRD_PARTY_NOTICES. Exact source vintage not established. |
| NASA POWER Canberra CSV | Attribution and exact query in datasets/energy/README.md; weather data not refreshed in this stage. |
| IPCC factors | Sample source identified in datasets/energy/README.md; review exact source/table and redistribution terms. |
| AMPL / PuLP teaching benchmark transcriptions | Source references in tests/published-examples.mjs; confirm redistribution/attribution before public release. |
| Historical assets and test logs | Retained, not independently cleared for all third-party rights or public disclosure. |
| Manuscript | Author review and publisher policies apply; no blanket manuscript/data license is asserted. |

Known documentation mismatch: tools/resco/THIRD_PARTY_NOTICES describes the initial unmodified vendor build and references an absent benchmarks/payload.json. Later wrapper initialization changes are recorded in REPORT-2.0.2-FA.md; current SHA-256 records reside in release manifests and PACKAGE-MANIFEST.json. The raw WASM remains unchanged. Historical notice is retained to avoid silently changing the deployed tree.
