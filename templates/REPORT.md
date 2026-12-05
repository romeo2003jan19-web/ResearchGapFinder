# ResearchGapFinder final report template

Use actual evidence in place of placeholders. Never fill an unknown value with a fabricated one. The default user-facing response is the concise batch below. Sections 1–8 are the detailed verification record, not the default visible answer; provide them separately on request or via an accessible artifact if supported. Do not omit research checks simply to shorten the answer, or claim to have stored an audit that was not actually created.

## Default concise answer — mandatory

Start directly with "Research gaps — batch [number]" and search-as-of date. Provide ten distinct ranked entries (fewer only for documented evidence shortfall). Target roughly 70–110 words per entry excluding reference titles/links; use compact bullets or short paragraphs, not long reports or wide tables. Each entry:

**[Continuous number]. [Specific research title]** — [primary gap class; difficulty: low/moderate/high/frontier; verified against documented search or explicitly provisional if requested]
- **Gap & novelty:** One or two precise sentences identifying what remains unresolved, how it differs from the closest studies, and a compact count/density indication if verified.
- **Research approach:** One sentence stating an actionable method, required data/equipment and measurable outcome; label unconfirmed access.
- **Importance & funding:** One sentence giving engineering value, scientific score /100 and independent funding status/score, with official link to strongest matching route if verified. If none, state status; no implied eligibility.
- **Papers:** 2–3 closest credible sources, each linked to DOI or publisher and marked Q1 (system/category/year verified), provisional Q1, non-Q1 or conference/other as appropriate.

Keep funding and evidence uncertainties visible. Provide a brief batch-level limitation note only if needed. Include at least seven non-theoretical primary gaps and at most three theoretical gaps when ten qualify (shorter batch: floor(0.30 × actual count) theoretical maximum); the target is not a reason to invent gaps. Do not include an executive essay, full search logs, generic explanations or redundant conclusion in the default response. End with exactly: **Should I continue searching for the next 10 research gaps?** Then stop. If fewer than ten qualify, state why and ask the same question; if the user accepts, continue numbering and exclude previously presented or equivalent gaps.

## Detailed evidence record (on request or separate accessible artifact)

Complete the following sections for the batch and repeat candidate-specific sections for each gap as needed. Maintain a ledger of gap IDs, titles, primary/secondary classes, contribution statements, novelty checks and batch numbers to prevent duplicates.

## 1. Executive recommendation

- Status: VERIFIED AGAINST DOCUMENTED SEARCH / PROVISIONAL / NO QUALIFYING GAP
- Field, topic, subtopic, search-as-of date, mapping window, all-years prior-art scope
- Proposed research title; primary gap class and optional secondary classes with evidence
- Gap statement: current capability; unresolved problem; proposed technical contribution
- Why it matters now; confidence and limitations; scientific score /100 and independent funding status/score

## 2. Search and multi-topic selection evidence

| Source | Exact query / filters | Date | Retrieved / screened | Credible eligible / Q1 subset | Coverage/access limits |
|---|---|---|---|---|---|

List all relevant discovered sources including inaccessible ones; provide unique screened counts, exclusion reasons, evidence-type split and ranking policy.

| Topic/subtopic | Credible unique count (peer-reviewed / preliminary / other) | Q1 subset | Parent field count | Papers per 1,000 parent-field works | Recent trend | Coverage / rationale |
|---|---|---|---|---|---|---|

Show at least three topics and two subtopics each if available; document shortfalls. Use comparable taxonomy levels and matched denominators; report observed ratios if incomplete. Show annual counts and peer-reviewed-only variants.

| Sensitivity test / query or source variant | Seed recovery n/N (if applicable) | Counts and density range | Rank or shortlist changes | New prior art / corrective action |
|---|---|---|---|---|

Include baseline, expanded and alternative queries, source leave-one-out if possible, time window and publication type sensitivity; report unresolved instability. Link/append ledgers and rationale for candidate shortlist.

## 3. Two or three closest credible research papers

| Full citation and DOI/publisher link | Venue/peer-review status; Q1 system, category, year and evidence if applicable | Methods and findings | Limitation and full-text location | Relevance to gap |
|---|---|---|---|---|

Prioritize verified Q1 for similarly relevant and rigorous anchors; justify more relevant non-Q1/conference work. Clearly mark provisional Q1 or unknown ranking and unavailable full text. Report evidence shortfall if fewer than two credible anchors. Additional prior-art and verification references may be listed separately.

## 4. Novelty audit

| Closest prior work (including non-Q1) | What is already solved | Proposed difference | Unresolved evidence | Threat to novelty |
|---|---|---|---|---|

State exact challenge queries, date, citations and results. Classify the gap (theoretical, methodological, empirical, computational, implementation), with evidence, consequence and appropriate test. Use bounded novelty wording; identify residual uncertainty.

## 5. Proposed research design

Research question; hypothesis or theoretical objective; proposed method; baselines; accessible datasets/equipment; metrics and success threshold; validation and uncertainty; pilot; falsification criterion; resource/ethics/implementation risks. Distinguish proposals from established facts.

## 6. Current relevance and independent international funding

Cite engineering demand and specific beneficiaries and impact.

| Country | Official funder/call ID and URL | Status/deadline | Amount if published | Eligibility, route and conditions | Thematic fit / funding score |
|---|---|---|---|---|---|

Include Bangladesh, Japan, Australia, Canada, USA, UK and other relevant programmes. Explicitly report no match/unknown and searched sources for each; separate current opportunities, strategic priorities and historical awards. Report READY / CONDITIONAL / STRATEGIC ONLY / NO MATCH FOUND / UNKNOWN, and independent funding alignment /5. Never promise funding or imply eligibility without evidence.

## 7. Scientific ranking and rejection log

| Candidate / gap class | Underexploration | Novelty | Importance | Feasibility | Scientific score /100 and decision | Independent funding status /5 |
|---|---|---|---|---|---|---|

Rank scientific PASS candidates by scientific score only. Show reasons for rejections and unresolved evidence; funding-ready alternatives are separately identified, not replacements for the top scientific result.

## 8. Reproducibility and limitations

Append source/query ledger, deduplicated paper ledger or machine-readable equivalent, screening criteria, taxonomy assignment rules, source gaps, Q1 verification gaps, inaccessible full texts, search truncation and funding eligibility uncertainties. State what evidence would overturn the conclusion. If no scientific result passes, explicitly report no qualifying gap, closest provisional candidate if useful and exact unresolved gates.

## Final quality check

Perform the pre-delivery review and structural validation in [qa/README.md](../qa/README.md). Record test execution status and unresolved scientific evidence issues; do not claim a passed structural test proves scientific truth.

- Research area supplied; live search executed; dates and sources traceable.
- All credible publications screened, deduplicated and counted; Q1 subset reported; field-normalised density and search sensitivity tested across multiple topics/subtopics.
- Two or three closest credible anchors with Q1 prioritised where appropriate; shortfalls disclosed.
- Gap classified with evidence; difficulty, dependencies and practical scope stated; batch mix checked; ten distinct qualifying gaps or explicit shortfall; no repeats across batches.
- Novelty challenged across all publication types; relevant full texts inspected.
- Current engineering demand and feasible test assessed; independent international funding search documented with status/eligibility verified where possible; lack of funding does not invalidate science.
- All material uncertainty disclosed; no claims of universal originality or guaranteed funding.
- Default answer concise, references traceable, detailed audits available when supported, and continuation question asked after the batch.
