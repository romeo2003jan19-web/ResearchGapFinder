# ResearchGapFinder V3.6

A model-independent, problem-first research discovery and validation protocol for engineering and related sciences. It is not a paper database, autonomous service, or guarantee of originality, publication or funding.

## Start

Connect an AI to this repository and live scholarly search. Prompt:

> Read AGENTS.md and its three core linked files. Start a new ResearchGapFinder session. Display all 20 numbered preliminary research leads in the first batch (maximum 25 words each), then immediately conduct mandatory full novelty verification of all 20 and show the strongest ten supported candidates. Continue in the same turn where supported; otherwise the next continuation runs the audit directly. Explain details only when I ask. Collect missing scope using the mandatory interactive circular multi-select form and custom answers specified in AGENTS.md. Follow the evidence gates and return only defensible results; never invent evidence.

On interactive hosts, Phase 1 must be a single working scope form with circular multi-select checkboxes (○ unselected, ● or a checked circle selected), editable custom-answer fields and a **Start research** submission button. Use native multi-select checkboxes if circular styling is unavailable. Do not present a Markdown table instead of a supported interactive form. Scope choices are inclusive OR (any selected option or combination is acceptable); only the research field is mandatory. Skills/software and available resources each have seven independent selectable categories plus an optional editable custom answer. Skills: programming, statistics/data analysis, AI/ML, numerical simulation, GIS/spatial analysis, engineering design software, and experimental/field methods. Resources: ordinary computing, GPU/HPC/cloud, public datasets/open-source tools, institutional/restricted data and literature, laboratory facilities, field access/equipment, and licensed software/research funding. See AGENTS.md for examples and exact intake rules; selected categories do not establish access to every example. On text-only hosts, explicitly provide a non-interactive numbered fallback and accept multiple choices in plain text.

For a continuing session, attach your saved ledger and specify which search to resume. No special platform, paid index or code execution is required for a limited run.

## Core reading (once per session)
- [AGENTS.md](AGENTS.md): canonical operating workflow.
- [Search](protocol/SEARCH.md): discovery, counter-search and capability tiers.
- [Validation](protocol/VALIDATION.md): evidence gates, decisions and ranking.
- [Report](templates/REPORT.md): short output and portable evidence records.

Read additional modules only when applicable: [funding](protocol/FUNDING.md), [data tools](tools/README.md), [QA](qa/README.md), [benchmark](benchmark/README.md). Platform instruction files point here via AGENTS.md.

## Execution at a glance

Follow the AGENTS state machine: INTAKE → PLAN → DISCOVERY → AUDIT → FINALISE. Record a compact internal plan before searching, retrieve evidence before writing leads, freeze the displayed pool, screen all candidates for decisive counterexamples, complete missing checks for survivors and reconcile results. Continuation resumes the exact pending check. Search logs and detailed designs remain internal unless requested. No extra setup, approval, administrative search or experiments are required. Scientific evidence standards are unchanged.

## Design

Start from observed failures, conflicting evidence, unvalidated conditions, missing rigorous evaluations or consequential open questions. Formulate a testable contribution and try to invalidate it before investing in deeper review. Scientific merit, evidence confidence and resource fit are separate. Density and Q1 are optional descriptive diagnostics, not eligibility gates. Funding is a separate opt-in assessment.

**Staged discovery and verification (V3.6):** deliver all twenty evidence-anchored preliminary leads together in the first batch (explicit user target allowed). Never split the default list into two batches of ten. Initial listings are provisional and use only cheap prior-art screens, not the full audit. Immediately after the pool is displayed, perform mandatory full novelty verification of every candidate in the same turn wherever the host supports it (otherwise on the next continuation), including four distinct counter-search queries across two scholarly sources per surviving candidate, closest primary full texts, scientific gates, practical fit and QA. Decisive rejects are logged immediately. Return exactly the ten strongest SUPPORTED gaps when ten or more qualify; otherwise return fewer with the precise shortfall, audit totals and unresolved blockers. Never label an incomplete audit complete or present provisional leads as verified. If none qualify, report none; do not substitute a ranked provisional list. Do not require a second discovery batch or separate approval for verification. No asynchronous work.

Maintain the practical-first mix (at least 80% practical by default), compact one-sentence discovery output, continuous numbering, and a reusable private ledger. Detailed explanations, exports, density, Q1 and funding remain opt-in. A real evidence shortfall is disclosed rather than padded.

## Quality assurance

Node.js 22+ (no npm dependencies): run node qa/test.mjs and node tools/test.mjs. Validate a batch with node qa/check.mjs batch.json [previous-ledger.json]. Read the QA guide before interpreting results. The structural tests do not establish scientific accuracy. The benchmark suite requires independently adjudicated cases and actual model outputs; no comparative performance is claimed.

Method references: [PRISMA-S](https://doi.org/10.1186/s13643-020-01542-z), [PRESS](https://pubmed.ncbi.nlm.nih.gov/27005575/). This protocol adapts transparent search methods; it is not a claim that each session is a systematic review.
