# QA V3.7

Discovery lists are provisional and are not passed to the audited-batch validator. Confirm twenty preliminary leads were delivered cumulatively in checkpointed segments (unless override or genuine shortfall), then audit the frozen pool in resumable segments. Verify each original ID has an audit outcome, reconcile counts, and require zero unresolved/unattempted for AUDIT COMPLETE. The existing structural validator checks audited batches only; it does not validate the new pool-level audit state or establish novelty. Apply the pool-level reconciliation manually.

Read the scientific checks in VALIDATION; no need to run tools for rejected candidates. Before delivery: researcher prepares evidence, critic targets the strongest novelty threat, verifier checks citations, resource route, gate decisions, semantic duplicates and structured record. Same-model passes are not independent. Fix material failures only; never loop indefinitely.

Run node qa/test.mjs (offline structural fixtures), node tools/test.mjs (offline data fixtures) and node qa/check.mjs batch.json [previous-ledger.json]. The validator handles SUPPORTED and PROVISIONAL batches, exact unknown-gate lists, tier limits, evidence access, applicable STANDARD/FOCUSED search floor and coverage, resource fit, novelty/scooping, numbering, duplicates, exactly ten for COMPLETE, explicit INCOMPLETE shortfall/missing count and the 20% theory-primary ceiling (explicit override only). It cannot verify real-world truth, semantic equivalence, access or whether a query was actually run. Manual check when code unavailable; state that. The V2 validator and synthetic fixture format are superseded. V2's limited bedload smoke test remains a historical observation, not a benchmark: [prior study](https://doi.org/10.1061/(ASCE)HY.1943-7900.0001474).

For empirical performance see [benchmark](../benchmark/README.md). No claim of perfection or best model.

## Behavioural acceptance checks (manual; not benchmark results)

- Scope already provided: no repeat intake; plan internally and begin retrieval.
- No live source: do not invent evidence/citations or claim supported novelty.
- A closely related study: compare achieved level and residual shortfall; support a measurable bounded improvement when all gates pass. Reject only demonstrated equivalent resolution or another failed gate.
- Twenty displayed, five decisive rejects, fifteen incomplete survivors: report zero supported and AUDIT INCOMPLETE if none passes; do not show a provisional top ten.
- Preliminary screening only: attempted = 0, unattempted = pool size. After actual audit actions, reconcile both count equations in AGENTS.
- Partial audit followed by continue: restore the latest durable ledger, resume missing checks, preserve IDs, no new discovery or repeat valid DONE checks. Simulate interruptions during discovery and candidate audit; verify next action, evidence references, counts and delivery flags survive. Missing/corrupt checkpoint triggers recovery, never silent restart.
- Shared query: count only for candidates whose specific results were actually inspected and logged. Failed retrieval does not satisfy the query floor.
- Optional work: skip counts, funding, benchmark or broad testing unless requested or decision-changing.

These checks assess instruction compliance; they do not establish novelty or cross-model performance.
