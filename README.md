# ResearchGapFinder V3.3

A model-independent, problem-first research discovery and validation protocol for engineering and related sciences. It is not a paper database, autonomous service, or guarantee of originality, publication or funding.

## Start

Connect an AI to this repository and live scholarly search. Prompt:

> Read AGENTS.md and its three core linked files. Start a new ResearchGapFinder session. Return only ten numbered, one-sentence research gaps in simple language (maximum 25 words each); label provisional gaps and explain only when I ask. Follow the practical-first ten-gap completion rule. Collect missing scope using the mandatory interactive circular multi-select form and custom answers specified in AGENTS.md. Follow the evidence gates and return only defensible results; never invent evidence.

On interactive hosts, Phase 1 must be a single working scope form with circular multi-select checkboxes (○ unselected, ● or a checked circle selected), editable custom-answer fields and a **Start research** submission button. Use native multi-select checkboxes if circular styling is unavailable. Do not present a Markdown table instead of a supported interactive form. Scope choices are inclusive OR (any selected option or combination is acceptable); only the research field is mandatory. Skills/software and available resources each have seven independent selectable categories plus an optional editable custom answer. Skills: programming, statistics/data analysis, AI/ML, numerical simulation, GIS/spatial analysis, engineering design software, and experimental/field methods. Resources: ordinary computing, GPU/HPC/cloud, public datasets/open-source tools, institutional/restricted data and literature, laboratory facilities, field access/equipment, and licensed software/research funding. See AGENTS.md for examples and exact intake rules; selected categories do not establish access to every example. On text-only hosts, explicitly provide a non-interactive numbered fallback and accept multiple choices in plain text.

For a continuing session, attach your saved ledger and specify which search to resume. No special platform, paid index or code execution is required for a limited run.

## Core reading (once per session)
- [AGENTS.md](AGENTS.md): canonical operating workflow.
- [Search](protocol/SEARCH.md): discovery, counter-search and capability tiers.
- [Validation](protocol/VALIDATION.md): evidence gates, decisions and ranking.
- [Report](templates/REPORT.md): short output and portable evidence records.

Read additional modules only when applicable: [funding](protocol/FUNDING.md), [data tools](tools/README.md), [QA](qa/README.md), [benchmark](benchmark/README.md). Platform instruction files point here via AGENTS.md.

## Design

Start from observed failures, conflicting evidence, unvalidated conditions, missing rigorous evaluations or consequential open questions. Formulate a testable contribution and try to invalidate it before investing in deeper review. Scientific merit, evidence confidence and resource fit are separate. Density and Q1 are optional descriptive diagnostics, not eligibility gates. Funding is a separate opt-in assessment.

Return exactly ten distinct candidates in each completed batch: at least eight practical, at most two theory-primary by default. Use established methods for meaningful empirical, computational, implementation or methodological contributions; fundamental invention is not required. Expand discovery and replace rejects until ten supported or evidence-anchored provisional candidates qualify. Separate supported from provisional leads. If a genuine limit prevents ten, explicitly report an incomplete search and the shortfall; never invent evidence. Default output is strictly ten numbered, plain-language gap statements (one sentence each, maximum 25 words per gap), with minimal provisional labels and essential limitations or inline citations where needed. No tables, explanations, methodologies, recommendations, follow-up questions or unsolicited files. Detailed evidence stays in the working ledger and is shown or exported only on request. Resume from an exportable ledger rather than rerunning identical searches.

## Quality assurance

Node.js 22+ (no npm dependencies): run node qa/test.mjs and node tools/test.mjs. Validate a batch with node qa/check.mjs batch.json [previous-ledger.json]. Read the QA guide before interpreting results. The structural tests do not establish scientific accuracy. The benchmark suite requires independently adjudicated cases and actual model outputs; no comparative performance is claimed.

Method references: [PRISMA-S](https://doi.org/10.1186/s13643-020-01542-z), [PRESS](https://pubmed.ncbi.nlm.nih.gov/27005575/). This protocol adapts transparent search methods; it is not a claim that each session is a systematic review.
