# Scientific decision rules

Apply gates to the actual proposed contribution, not a broad topic. PASS requires affirmative evidence; FAIL is a demonstrated disqualifier; UNKNOWN is incomplete evidence. Reject any candidate with a FAIL from the deliverable list (retain reason in ledger). Do not disguise a failed novelty claim by changing only geography, dataset or hyperparameters; redefine a meaningful contribution and revalidate.

## A — Problem evidence and consequence
PASS: credible evidence of a consequential unresolved problem under defined conditions, traceable to inspected primary full text (e.g. measured discrepancy, conflicting outcomes, untested assumption with a reason it matters, or a precise theoretical open question). Distinguish observed result, author limitation, analyst inference and conjecture. Show why solving the problem matters; no scarcity prerequisite. Missing full text, unclear units or unclear conditions -> UNKNOWN. No meaningful problem -> FAIL.

## B — Adversarial novelty
PASS: bounded technically distinct contribution after SEARCH counter-search floor, source/type coverage, all-years prior-art and recent follow-up checks; compare closest inspected works (normally 2–3 credible anchors, at least two full-text anchors for supported status) and any decisive competing work. Record what each already solves, difference, strongest threat, unresolved uncertainty and scooping risk (LOW/MEDIUM/HIGH/UNKNOWN with rationale; never claim to predict competitors). A stated follow-up is a risk, not automatically a novelty failure. Equivalent published/available solution -> FAIL unless substantively redefined. Weak search or missing decisive text -> UNKNOWN. Use “no equivalent identified in documented searches as of [date].”

## C — Scientific importance
PASS: plausible nontrivial contribution supported by technical or scientific evidence, measurable consequence, intended beneficiaries or scientific advance. A routine use of established technique without new insight is not enough. Unsupported significance -> UNKNOWN; trivial or obsolete -> FAIL.

## D — Testability
PASS: question, feasible-in-principle method, baseline/control or theoretical comparator, measurable metric or proof criterion, small pilot and falsification criterion; credible validation and uncertainty route; disclose ethics, licence and major validity threats. No meaningful test/design -> FAIL. Missing design evidence -> UNKNOWN. A completed pilot is not required for recommending a candidate; never pretend one was run.

## Resource fit (independent of A–D)
CONFIRMED: necessary dataset, software, apparatus or facility has a working authoritative link or documented user-confirmed access; suitability, licence/permissions, skills, computing and time fit checked. A public landing page does not prove download/access or data suitability. CONDITIONAL: a specific viable route exists but permissions, costs, time or suitability still unresolved. UNCONFIRMED: route or constraints unknown. INFEASIBLE: known hard constraint; exclude from practical recommendations, optionally explain separately. No requirement for a dataset for purely theoretical work; verify proof prerequisites and resources appropriate to the method. Clearly distinguish public access verified from user-reported access. Do not call conditional/unconfirmed work ready-to-execute.

## Classification and status
Primary type: theoretical (proof/mechanism/model), methodological (procedure or evaluation), empirical (observations/replication), computational (algorithm/error/scalability), implementation (integration/operational reliability). Classify by actual work, not motivation. Difficulty LOW/MODERATE/HIGH/FRONTIER based on resources and expertise; fundamental new theory ordinarily HIGH/FRONTIER. Default prefer achievable non-theoretical work, max floor(0.30 × delivered count) theory-primary. Never pad.

- SUPPORTED: A–D PASS, Tier A/B, at least two credible full-text anchors, required counter-search completed, no known equivalent. This is bounded by the recorded search, not proof of originality. Resource fit remains separate.
- PROVISIONAL: no FAIL, at least one UNKNOWN, or restricted Tier C; exact unknown gates, reason and next decisive check required. At least one traceable anchor for a research lead; if no traceable evidence, label informal exploratory ideas outside the ranked batch, not research gaps.
- REJECTED: any FAIL or established equivalent; record reason, do not deliver as qualifying.

Merit: STRONG (consequential problem, substantive contribution, compelling test); MODERATE (meaningful but more bounded/conditional value); WEAK (insufficient expected value; normally reject or omit). Confidence HIGH/MODERATE/LOW reflects evidence directness, search breadth and unresolved threats, not subjective probability; provisional LOW or MODERATE, never HIGH. Supported does not imply high confidence. Rank supported first by merit, then confidence, then fit, then user priority; provisional separately. Explain ties briefly when material. No /100 score. Avoid claiming all recommendations are equally novel.

## QA and stop
Check actual paper identity/retraction status, inspect evidence location, verify strongest prior art, contrast exact conditions, test resource fit, review history for semantic duplicates, check status and counter-search log. Reuse evidence; one focused adversarial and verifier pass by default, repeat only for a material unresolved issue. Independent external review is optional, never claimed when self-review. Funding is separate and opt-in (FUNDING.md); Q1/counts optional (SEARCH.md). A structured validator checks declared evidence and contradictions, not scientific truth.
