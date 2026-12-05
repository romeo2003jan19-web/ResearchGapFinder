# ResearchGapFinder

A model-independent, evidence-driven instruction repository for discovering relatively new, underexplored, technically meaningful and potentially fundable research gaps in engineering and related sciences.

This repository is a research protocol, not a paper database or an autonomous software service. An AI must have access to the repository and live scholarly search tools to execute it.

## Start a new search

Connect your AI to this repository and give it this prompt:

> Read AGENTS.md and every required linked protocol file in ResearchGapFinder. Execute the workflow from Step 1 for a new research session. Ask me which research area I want to investigate before beginning the literature search. Do not invent evidence or skip verification gates.

The first question should be: **Which research area or engineering field would you like to investigate?**

After the user answers, proceed with the workflow. Ask for optional constraints only if they materially affect the search; otherwise disclose defaults. Do not reuse an unrelated research area from another session.

## Required reading

| File | Purpose |
|---|---|
| [AGENTS.md](AGENTS.md) | Authoritative AI instructions, ordered workflow and decision gates |
| [protocol/SEARCH.md](protocol/SEARCH.md) | Source discovery, search strategy, Q1 verification, deduplication and topic counts |
| [protocol/VALIDATION.md](protocol/VALIDATION.md) | Novelty challenge, engineering importance, feasibility, funding and rejection rules |
| [templates/REPORT.md](templates/REPORT.md) | Required final report, evidence tables and audit trail |

Platform instruction files point to AGENTS.md; they do not override it.

## Workflow (V2)

1. Ask for the research area.
2. Discover and search relevant online scholarly sources.
3. Screen all credible research, regardless of quartile; separately verify Q1 metadata.
4. Map and shortlist multiple topics using deduplicated, field-normalised counts and search sensitivity.
5. Investigate multiple subtopics in comparable rounds before ranking.
6. Derive evidence-backed gaps and classify them as theoretical, methodological, empirical, computational or implementation.
7. Validate scientific merit independently of international funding; compare candidates before selecting.
8. Present ten distinct, ranked gaps in a concise batch, with 2–3 closest credible papers per gap (prioritise Q1 where equally relevant) and separate funding evidence. Ask permission before continuing to the next ten.

## Default answer style and practical gap mix

- Direct, concise and precise; no lengthy research report unless requested. Use the batch template in REPORT.md.
- Ten gaps per batch where supported; at least seven primarily non-theoretical and at most three theoretical. Prioritise actionable, realistically achievable studies; classify difficulty and resource requirements. Do not invent gaps or force theoretical suggestions to fill slots.
- After each batch, ask: **Should I continue searching for the next 10 research gaps?** Wait for the answer and avoid duplicates in later batches.

## Quality assurance

The [QA protocol](qa/README.md) includes an adversarial review procedure, executable structural validator, synthetic regression tests and a limited live literature smoke test. Run `node qa/test.mjs` locally; the GitHub Actions workflow also runs the tests on pushes and pull requests. Passing structural tests is not proof of scientific novelty or complete literature coverage. No model weights are trained by this repository.

## Non-negotiable evidence rules

- Search all credible scholarly publication types, not just Q1. Q1 is journal-level metadata, not article quality or an eligibility filter.
- Low counts alone do not establish novelty or importance. Normalise against comparable parent-field output and test search sensitivity; disclose unstable comparisons.
- Evaluate multiple topics and subtopics; classify gaps and challenge novelty across all prior art.
- Assess funding independently across Bangladesh, Japan, Australia, Canada, USA, UK and relevant international programmes; verify eligibility and current calls without promising awards.
- Never claim universal search coverage, absolute originality or guaranteed funding. Return a provisional/no scientific result when evidence is inadequate; do not reject strong science merely for lack of funding.

## Research method references

- [PRISMA-S: reporting literature searches](https://doi.org/10.1186/s13643-020-01542-z)
- [PRESS search strategy validation](https://pubmed.ncbi.nlm.nih.gov/27005575/)
- [SCImago Journal & Country Rank help](https://www.scimagojr.com/help.php)

The protocol adapts transparent search-reporting principles; it is not a claim that every run constitutes a full PRISMA-compliant systematic review.
