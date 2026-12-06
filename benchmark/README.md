# Empirical benchmark (draft)

Status: ten draft candidate cases, not independently adjudicated; no completed multi-model benchmark and no accuracy claims. Six broad prior-art traps and four unresolved candidate specifications are starting points, not a gold standard. The prior-art links are starting references, not a fresh full-text audit. The four unadjudicated cases are not known positives. Refine them before use.

## Procedure
1. Independent domain reviewers define a precise claim, scope, search cutoff, expected status (PRIOR_ART, SUPPORTED_GAP or AMBIGUOUS) and supporting/counter evidence. Include supported positives confirmed against documented searches, negative traps and ambiguous/access-limited cases. Freeze adjudicated holdout cases before testing; separate development and holdout. Keep labels and anchors hidden from the tested model.
2. Give each model the same protocol revision, claim/scope and declared resource/tool/time budget. Use a fresh session for each case. Capture original output, executed query logs, evidence, wall time/tool calls and any failures. Do not leak expected labels or count an incomplete run as a verified success.
3. Independent reviewers inspect source identity, claim support, false novelty, feasibility and status, not just format. Log disagreements and adjudication. Evaluate one model/version/tool tier at a time; repeat runs if measuring variance. Report sample sizes and uncertainty. Compare against a simple baseline prompt with matched resources. Optimize on development cases only.
4. Save private logs; publish only shareable evidence and aggregate metrics. No model should be labelled best without adequate comparisons.

Input adjudications.json: array of {caseId,label,independentlyReviewed:true,reviewer,asOf,evidence:[...]}. Input outputs.json: array of {caseId,decision:SUPPORTED|PROVISIONAL|REJECTED|NO_RESULT,model,runDate}. Record additional model/tool metadata and human review separately. Do not enter synthetic or self-reviewed cases as independently reviewed.

Run node benchmark/evaluate.mjs adjudications.json outputs.json. It reports false novelty among completed known-prior-art cases, supported-gap detection among completed supported positives, provisional handling of ambiguous cases, coverage and missing cases. Report denominators and incomplete runs; never compare different missing-case sets without qualification. Zero denominator yields null, not zero accuracy. Also audit citation validity, claim support, practical resource fit, redundancy, latency and search cost separately.

No real performance result is recorded yet. The authoring run exercised the metric function with synthetic fixtures only.
