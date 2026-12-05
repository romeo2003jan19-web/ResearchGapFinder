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

## Workflow

1. Ask the user for the research area.
2. Discover relevant online literature sources and search systematically.
3. Verify authentic Q1 journal publications as primary evidence.
4. Compare deduplicated publication counts across comparable topics.
5. Investigate low-density, emerging subtopics.
6. Read the closest papers and identify a specific unresolved research problem.
7. Challenge novelty and check current engineering relevance, feasibility and real funding opportunities; reject and iterate if a gate fails.
8. Present the strongest surviving gap and two or three closest verified Q1 papers, with citations, funding evidence and limitations.

## Non-negotiable evidence rules

- Q1 is a journal-level, year- and category-specific ranking, not a certification of an individual article's quality.
- Primary papers and the main publication-count corpus must satisfy the Q1 verification policy. Other authentic work, including conferences, preprints, patents and non-Q1 papers, must be checked separately for prior art; they cannot be misrepresented as Q1.
- Low publication count alone does not demonstrate novelty or importance. Count only unique records, compare equivalent scopes and check for indexing bias.
- Never claim that every publication or website in existence was searched. Record coverage, inaccessible sources and exact queries.
- Never promise publication, grant funding or absolute global originality. If no candidate passes the gates, return an evidence-based no-result or provisional result.

## Research method references

- [PRISMA-S: reporting literature searches](https://doi.org/10.1186/s13643-020-01542-z)
- [SCImago Journal & Country Rank help](https://www.scimagojr.com/help.php)

The protocol adapts transparent search-reporting principles; it is not a claim that every run constitutes a full PRISMA-compliant systematic review.
