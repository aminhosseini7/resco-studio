RESCO Studio v2.0.4 — Offline Stability & Scientific Reliability Release

This reliability release preserves the existing mathematical optimization models and HiGHS 1.16.0 engine. Offline preparation now runs in the foreground page with bounded concurrent downloads, per-file retries, SHA-256 and size verification, and reuse of valid cached resources. The service worker serves verified cached assets and checks final readiness. The versioned runtime is isolated from previous releases.

Owner-reported acceptance on Microsoft Edge (9 December 2026): all 139 required resources verified after retry; offline reload, Facility Location benchmark (260 CU, zero relative MIP gap), and browser restart/project recovery offline passed. This is not a comprehensive cross-browser certification. See publication/OFFLINE-ACCEPTANCE-2.0.4.md and tests/release-2.0.4/results.txt.

Live version: https://amin-hosseini.ir/tools/resco/v2.0.4/
Historical v2.0.2 archive: https://doi.org/10.5281/zenodo.24982147
All versions: https://doi.org/10.5281/zenodo.24982146

Published 9 December 2026: https://doi.org/10.5281/zenodo.25009899. Prior published tags and DOI records must remain unchanged. Live data retrieval requires internet; no measured industrial validation or peer-reviewed software article is claimed. Original RESCO software code is licensed under MIT (see LICENSE and LICENSE-SCOPE.md). Separate documentation, datasets and third-party material are not blanket-relicensed. Existing third-party terms remain in effect; independent legal clearance of every historical asset is not asserted.
