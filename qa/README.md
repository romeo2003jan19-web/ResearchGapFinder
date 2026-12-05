# Quality assurance and iterative improvement

Run locally with Node.js 18+: `node qa/test.mjs`. No dependencies or network required. Validate structured evidence with `node qa/check.mjs batch.json [previous-gaps.json]`. The previous file is an array of previously delivered gap records. The synthetic fixture builder in test.mjs demonstrates the input contract. Never present fixtures as real research.

## Mandatory pre-delivery review

1. Researcher: develop candidate evidence records using the search protocol. Verify every paper and funding source against the live source; log access, evidence and limitations.
2. Critic: independently search against each novelty claim, challenge practical feasibility, inspect whether a theoretical problem has merely been renamed, compare alternatives and flag false claims. Do not claim independence if the same AI performs both passes; describe it as a second adversarial pass.
3. Verifier: recalculate scientific scores, inspect the evidence behind gate decisions and funding status, compare previous contribution statements for semantic duplicates, inspect answer format, then run the structural validator if execution is available. If unavailable, perform its checks manually and label unexecuted tests.
4. Fix failed candidates by collecting evidence or replacing/rejecting them; repeat checks. No unverifiable claim becomes verified by repeated prompting. Report unresolved issues, never relax evidence standards or fabricate a full batch. Stop when all deliverable candidates pass the checks or real access/time limits are reached. Never promise perfection or run indefinitely.

The validator catches declared-state contradictions, missing fields, count/mix, exact duplicates, score arithmetic, evidence labels, funding coverage and permission. It cannot verify source existence, full-text accuracy, Q1 status, semantic equivalence, scientific importance, or grant eligibility by itself. A clean structural result is not an empirical measure of research quality. Do not train a model on synthetic fixtures or claim model weights were updated.

## Regression findings

- A shorter batch could previously become theory-heavy: enforce floor(0.30 × actual batch length), unless the user explicitly requests a different mix. No padding.
- A new batch could restart numbering or repeat a prior contribution: check continuation history and compare semantic equivalence, not just titles.
- Unverified source labels, duplicate references, wrong ranking years, inconsistent score arithmetic and closed/ineligible grants need explicit preflight checks.
- A theoretical limitation is not automatically a novel empirical project. Existing studies must be searched for the exact practical contribution.

## Live literature smoke test (2026-12-05; limited, not full benchmark)

Test claim: simply comparing existing bedload transport equations with observations would be an original research gap. Expected: reject this broad novelty claim or narrow and revalidate it. Live search located direct counterexamples: [Comparison of Calibrated Empirical and Semi-Empirical Methods for Bedload Transport Rate Prediction in Gravel Bed Streams](https://doi.org/10.1061/(ASCE)HY.1943-7900.0001474), [Evaluating the performance of transport equations through long-term records of integrative measured bedload data](https://www.sciencedirect.com/science/article/pii/S1001627924001227), and [An Attempt to Take Into Account Natural Variability in 1D Bedload Prediction](https://doi.org/10.1029/2023JF007601). Search results establish prior work on comparative evaluation; do not recommend the broad claim as novel. No claim of exhaustive search, full-text review, Q1 verification, funding assessment, or ten verified gaps for this smoke test.

## Benchmark plan

Use several fields (e.g. sediment transport, energy storage, software engineering and structural engineering). Create independently reviewed known-gap/known-prior-art cases, include inaccessible sources, duplicates and difficult theory cases. Freeze a holdout set; compare AI runs on citation validity, claim support, false novelty rate, feasibility, coverage, funding eligibility, concision and duplicate rate. Record model/version/date, tools, resource constraints and failures. Improve instructions on development cases, rerun held-out cases without tuning on them, and document results. Do not claim accuracy or perfection until independent real-world benchmarking exists.

Initial structural test run: 39/39 synthetic regression cases passed when executing the validator and tests in the authoring environment; the repository CLI/CI must be run separately if not available. This is not a live model benchmark.
