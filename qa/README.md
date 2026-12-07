# QA V3.4

Discovery lists are provisional and are not passed to the audited-batch validator. After the pool reaches its target, verify each original ID has an audit outcome, reconcile counts, and require zero unresolved/unattempted for AUDIT COMPLETE. The existing structural validator checks audited batches only; it does not validate the new pool-level audit state or establish novelty. Apply the pool-level reconciliation manually.

Read the scientific checks in VALIDATION; no need to run tools for rejected candidates. Before delivery: researcher prepares evidence, critic targets the strongest novelty threat, verifier checks citations, resource route, gate decisions, semantic duplicates and structured record. Same-model passes are not independent. Fix material failures only; never loop indefinitely.

Run node qa/test.mjs (offline structural fixtures), node tools/test.mjs (offline data fixtures) and node qa/check.mjs batch.json [previous-ledger.json]. The validator handles SUPPORTED and PROVISIONAL batches, exact unknown-gate lists, tier limits, evidence access, search floor and coverage, resource fit, novelty/scooping, numbering, duplicates, exactly ten for COMPLETE, explicit INCOMPLETE shortfall/missing count and the 20% theory-primary ceiling (explicit override only). It cannot verify real-world truth, semantic equivalence, access or whether a query was actually run. Manual check when code unavailable; state that. The V2 validator and synthetic fixture format are superseded. V2's limited bedload smoke test remains a historical observation, not a benchmark: [prior study](https://doi.org/10.1061/(ASCE)HY.1943-7900.0001474).

For empirical performance see [benchmark](../benchmark/README.md). No claim of perfection or best model.
