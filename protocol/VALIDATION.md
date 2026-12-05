# Research-gap validation and funding protocol

Scientific gates A–D determine scientific merit; funding assessment E is independent and cannot override or veto scientific merit. Use PASS / FAIL / UNKNOWN with evidence and rationale. UNKNOWN is not PASS.

## A. Underexploration and emergence

Confirm comparatively low field-normalised density across all credible scholarly works, with matched denominators and search sensitivity tests in SEARCH.md. Q1 counts are descriptive only. Compare multiple topics/subtopics before ranking; report instability or incomplete coverage. Look for recent first appearances, new enabling technologies, changing requirements or emerging demands. Distinguish an emerging area from a mature but neglected problem; label the latter accurately. Reject artificially niche variants, obsolete problems, unmeasurable problems and low counts caused by poor retrieval. No universal paper-count threshold defines underexploration.

## B. Novelty challenge (adversarial)

State a candidate in one sentence: existing work solves X under Y; Z remains unresolved; we propose to test W against baseline B under conditions C. Define the actual technical difference and why it matters.

Search exact and paraphrased claims, synonyms, method/problem combinations, competing approaches, related domains, recent preprints, conference proceedings, patents, theses, implementations, forward/backward citations, and all available publication years. Search specifically for work that would invalidate the claim; do not merely collect supporting work. Check latest online-first publications and publication dates. Read the closest available full texts including methods/results/discussion, supplementary material and relevant tables/figures. Record evidence locations (section/page/table) and distinguish author-stated limitations from analyst inference. Abstract-only claims are provisional.

Construct a nearest-prior-art matrix: paper, task, method, data/system, assumptions, evaluation, achieved result, unresolved limitation, proposed difference, threat to novelty. If equivalent work exists, reject or redefine the contribution and repeat counts/novelty checks for changed scope. A new location, dataset, minor tuning or method combination alone is not substantive novelty unless a meaningful new scientific question and measurable consequence are demonstrated. Never assert "first ever" or "no research exists" without bounded evidence. Select two or three closest credible anchors; prioritize verified Q1 among equally relevant rigorous papers, but include directly relevant non-Q1/conference evidence where justified. List material counterevidence regardless of venue.

## B.1 Mandatory research-gap classification

Assign one primary class and optional secondary classes; justify each with concrete evidence and specify the corresponding validation method:
- **Theoretical:** missing explanation, proof, model or governing relationship; validate by derivation, proof, counterexample or model comparison.
- **Methodological:** inadequate study design, measurement, procedure or evaluation; validate via controlled comparisons, bias/error analysis or robustness tests.
- **Empirical:** missing, contradictory or insufficient observations under meaningful conditions; validate with representative data, experiments or replication.
- **Computational:** unresolved algorithmic accuracy, complexity, scalability, numerical reliability or resource constraint; validate with benchmarks, complexity/error analysis and reproducible baselines.
- **Implementation:** gap between established knowledge and deployment, integration, reliability or practical adoption; validate in realistic operational scenarios against defined requirements.

Overlapping categories are allowed; a missing study, dataset or application alone is not a demonstrated scientific gap. Report the unresolved question, evidence, consequence and falsification criterion.

## C. Current engineering and research importance

Use current authoritative evidence such as peer-reviewed findings, official standards/roadmaps, industry technical reports, government needs and documented operational constraints. Show who benefits, what fails today, magnitude or consequences when verified, and why the proposed research improves the situation. Distinguish societal, scientific and commercial importance. Reject unsupported hype or problems with no credible demand. Do not invent market size, failure rates or cost estimates.

## D. Feasibility and contribution

State a precise research question, testable hypothesis (or appropriate theoretical objective), independent/dependent variables, datasets or experimental apparatus, access/license status, baselines, evaluation metrics, validation and uncertainty methods. Identify resource requirements, timeline estimate as an assumption, skill/equipment dependencies, ethics/safety and major threats to validity. Provide a small pilot and falsification criterion. If required data/equipment/permissions are not confirmed, mark conditional or UNKNOWN, not guaranteed. Reject when the core experiment is infeasible within known constraints or no meaningful test can be designed.

## D.1 Practical feasibility and balanced batches

Prefer scoped, actionable research that can make a meaningful contribution using existing theory, accessible data, simulations, experiments, model improvement, comparison, uncertainty analysis or practical implementation. Do not assume the user has specialist laboratories, unlimited funding, advanced mathematical expertise or access to proprietary datasets. If resources are unspecified, use a modest-resource baseline (public data, ordinary computing or accessible lab/field facilities where confirmed) and label assumptions. Difficulty is independent of scientific importance:
- **Low:** established methods with accessible inputs and manageable validation.
- **Moderate:** substantial analysis, modelling, coding or manageable experimental work; clear dependencies and test.
- **High:** specialist theory, equipment, data or extensive validation; conditional on stated resources.
- **Frontier:** new fundamental theory, governing law, major proof or unresolved mechanism requiring exceptional expertise or resources; ordinarily not suitable as a default recommendation.

For each gap identify the smallest scientifically defensible contribution, realistic method, inputs, skill/equipment needs and a measurable success criterion. Prefer achievable low/moderate difficulty candidates; flag high/frontier candidates and do not misrepresent them as easy. Do not simplify away the actual novelty. A theoretical limitation can often motivate an empirical, computational or methodological study (e.g., benchmark existing sediment transport models under defined conditions, quantify prediction errors or test a bounded mechanism) without claiming to invent a universal new theory. Classify by the actual proposed contribution, not the motivation. Do not disguise a theory-dependent project as practical.

Default batch policy: 10 distinct gaps, at least 7 primarily non-theoretical and at most 3 primarily theoretical; aim for diversity across methodological, empirical, computational and implementation categories when supported. No minimum theoretical quota and no forced category quotas. Theoretical suggestions must have bounded questions, a credible research route and honest difficulty; avoid broad requests to discover fundamental laws or solve entire unresolved mechanisms. A candidate requiring a new foundational theory is a high/frontier challenge, not a routine project. Scientific gates still apply to every recommended gap. Select the highest-scoring qualifying practical/diverse set within the batch policy; disclose any higher-scoring excluded candidates due to the mix, without altering their scientific scores. If insufficient qualifying non-theoretical gaps exist, expand the search or return a shorter batch; do not fill remaining slots with theoretical gaps or fabricated ideas. For a shorter batch the theoretical cap is floor(0.30 × actual batch size). Override the mix only at the user's explicit request. Require an adversarial practical-feasibility and novelty review before delivery; see ../qa/README.md.

## E. Independent international funding assessment

For each scientifically promising candidate, explicitly search the following six countries and relevant international schemes. Log search date, official sources, scope and results for each country even if no opportunity is found. These are discovery starting points, not live grant listings:

| Country/region | Official starting sources |
|---|---|
| Bangladesh | [UGC research projects](https://www.ugc.gov.bd/service-details/research-projects), [Ministry of Science and Technology R&D grants](https://grant.most.gov.bd/en/services/most/grants-application-r-and-d-project), [ICT Division grants](https://ims.ictd.gov.bd/?lang=english) |
| Japan | [JSPS](https://www.jsps.go.jp/english/), [JST](https://www.jst.go.jp/EN/) |
| Australia | [ARC](https://www.arc.gov.au/), [GrantConnect](https://www.grants.gov.au/) |
| Canada | [NSERC](https://www.nserc-crsng.gc.ca/), [CIHR](https://cihr-irsc.gc.ca/e/193.html), [SSHRC](https://www.sshrc-crsh.gc.ca/) |
| USA | [NSF](https://www.nsf.gov/funding), [NSF awards](https://www.nsf.gov/awardsearch/), [Grants.gov](https://www.grants.gov/), [DOE](https://www.energy.gov/science/funding-opportunities), [NIH RePORTER](https://reporter.nih.gov/) |
| UK | [UKRI](https://www.ukri.org/opportunity/), [Gateway to Research](https://gtr.ukri.org/) |
| International and other relevant countries | [EU Funding & Tenders](https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/home), [CORDIS](https://cordis.europa.eu/), multilateral, university and industry programmes |

Discover additional official field-specific sources. Distinguish direct applicant, host-university, collaboration/consortium, scholarship/fellowship and relocation routes; never assume foreign applicants qualify. Verify call title/ID, official URL, scope, status, deadline/time zone, amount/currency if published, applicant/institution/geography requirements, partnership conditions and thematic fit. Distinguish current calls from historical awards and roadmaps. Mark eligibility unknown or conditional unless confirmed; do not infer user nationality or affiliations. Check deadlines and links at run time.

Funding status (independent of scientific gates):
- READY: verified open or officially announced upcoming opportunity with substantive match and confirmed credible eligibility route.
- CONDITIONAL: plausible verified opportunity, but applicant/host/partner eligibility or another material requirement is unresolved.
- STRATEGIC ONLY: relevant official priorities or awards, but no verified open/upcoming opportunity.
- NO MATCH FOUND: documented search found no suitable route.
- UNKNOWN: coverage or verification insufficient.

Report opportunity-level status plus country-level summary. Rank funding alignment separately: 0 no documented alignment, 1 weak, 2 limited, 3 credible thematic fit, 4 strong verified call match with conditional eligibility, 5 strong verified call match and confirmed eligibility. Unknown is unscored. This is a rubric, not a funding probability. No funding outcome changes scientific gate status or scientific ranking.

## F. Scientific ranking and iteration

Compare candidates from multiple topics and subtopics after applying A–D. Apply the practical mix in D.1 when selecting a batch; order selected gaps by scientific score, keeping funding separate. Record scientific failures and unresolved evidence; investigate alternatives and expand searches when remediable. If no candidate passes A–D, report a provisional/no scientifically qualifying gap. Do not stop the scientific search merely because grants are unavailable. Stop at documented candidate exhaustion or actual limits.

For scientific PASS candidates only, score 0–5 per dimension (0 absent, 1 weak, 2 limited, 3 adequate, 4 strong, 5 exceptional): novelty evidence 35%; underexploration/emergence 25%; engineering importance 25%; feasibility 15%. Scientific score /100 = sum(weight × rating / 5). Justify each rating, disclose uncertainty; unknown scientific gates preclude verified ranking. Break ties by stronger novelty evidence then robust underexploration. Do not mix funding scores into the scientific score. Report separate funding status and funding alignment /5; identify funding-ready alternatives without replacing the highest-science recommendation. Weights are local judgments, not empirical probabilities.
