# Online acceptance evidence — RESCO Studio 2.0.2
Observed on 8 December 2026 on the versioned launch page at https://amin-hosseini.ir/tools/resco/launch-2.0.2.html, using owner-supplied screenshots, deployment diagnostics and a research-record export. These are user-observed browser runs, not independent browser automation or industrial validation.

| Check | Evidence and disposition |
|---|---|
| Deployment probe | 8 inspected files returned HTTP 200, valid JavaScript MIME and matching SHA-256; worker ready in 34 ms after the file checks. This does not establish integrity of every deployed file. |
| Facility location | Optimal within solver tolerances; cost and bound 260 CU; gap 0%; full service; 54.8 ms solve time. |
| Agricultural biomass | Optimal; objective 36771.30066146419 USD in exported record; gap 0%; full service in screenshot; operating cost 28071.30 USD; capital 8700 USD; displayed solve time 1.5 ms. Synthetic inputs. |
| Risk Lab | 30 requested and 30 optimal samples; full service in all 30; no route outage in the displayed configuration; synthetic probabilities, not calibrated risks. |
| Canberra | Optimal; objective and bound 1391378.147 AUD as displayed; gap 0%; validated primal passed; 48 periods; 433 rows / 387 columns; 321 ms solve time; delivered electricity 7.2 MWh. Bundled public reanalysis weather, synthetic engineering and cost inputs. |
| Research record | Owner-supplied JSON parsed; internal SHA-256 verified using the actual 2.0.2 verifyReport function. Network status optimal, risk analysis complete (30 samples), energy and finance not run in that particular record; no raw reproduction payload. Record hash: 74f4763a5541284f55594543e9387cd08561c0bed997c39df6dcd52e3c8c0855. Hash is an integrity check, not a signature. |
| Project save | Owner reported “Project saved on this device.” |
| Persistent storage | Owner reported browser granted persistence; not a guarantee against manual deletion. |
| Project recovery after restart | Owner waived final test; NOT VERIFIED. |
| Full offline reload and solve | Owner waived final test; NOT VERIFIED. |
| Other checks | Owner reported completing the other earlier checklist items; no individual raw logs for each. No full browser matrix, live external API validation, or measured industrial validation. |

Raw screenshots, original diagnostic files, and original owner-exported research records are deliberately not distributed in this publication package. The above values are a summarized observation record, not a new independent result.
