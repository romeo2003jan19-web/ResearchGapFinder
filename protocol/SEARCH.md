# Literature search and Q1 verification protocol

## 1. Source discovery

At run time, search the live web for databases and scholarly sources appropriate to the supplied field. Use this starter registry as a minimum discovery checklist, not an exhaustive list or evidence that a source was searched. Determine applicability and access; include newly found sources. Do not claim a subscription database was searched unless it actually was.

| Source family | Starting points |
|---|---|
| Multidisciplinary indexes | [Scopus](https://www.scopus.com/), [Web of Science](https://www.webofscience.com/), [OpenAlex](https://openalex.org/), [Crossref](https://search.crossref.org/), [Google Scholar](https://scholar.google.com/), [Semantic Scholar](https://www.semanticscholar.org/), [Dimensions](https://www.dimensions.ai/), [Lens](https://www.lens.org/) |
| Engineering and computing | [IEEE Xplore](https://ieeexplore.ieee.org/), [ACM DL](https://dl.acm.org/), [Engineering Village](https://www.engineeringvillage.com/), [Inspec](https://www.theiet.org/publishing/inspec/), [ASCE Library](https://ascelibrary.org/), [ASME Digital Collection](https://asmedigitalcollection.asme.org/), [DBLP](https://dblp.org/), [USENIX](https://www.usenix.org/publications/proceedings), [ACL Anthology](https://aclanthology.org/) |
| Publisher libraries | [ScienceDirect](https://www.sciencedirect.com/), [Springer Nature Link](https://link.springer.com/), [Wiley](https://onlinelibrary.wiley.com/), [Taylor & Francis](https://www.tandfonline.com/), [SAGE](https://journals.sagepub.com/), [IOP](https://iopscience.iop.org/), [ACS](https://pubs.acs.org/), [RSC](https://pubs.rsc.org/), [Nature](https://www.nature.com/), [Oxford Academic](https://academic.oup.com/), [Cambridge Core](https://www.cambridge.org/core) |
| Domain-specific | [PubMed](https://pubmed.ncbi.nlm.nih.gov/), [Europe PMC](https://europepmc.org/), [NASA ADS](https://ui.adsabs.harvard.edu/), [TRID](https://trid.trb.org/), [OSTI](https://www.osti.gov/), plus area-specific professional societies, indexes and national repositories |
| Open repositories and early work | [arXiv](https://arxiv.org/), [TechRxiv](https://www.techrxiv.org/), [bioRxiv](https://www.biorxiv.org/), [ChemRxiv](https://chemrxiv.org/), [CORE](https://core.ac.uk/), [OpenAIRE](https://explore.openaire.eu/), [Zenodo](https://zenodo.org/), institutional repositories, doctoral theses, [OSF](https://osf.io/) |
| Prior art and applied evidence | [Google Patents](https://patents.google.com/), [Espacenet](https://worldwide.espacenet.com/), [WIPO PATENTSCOPE](https://patentscope.wipo.int/), [GitHub](https://github.com/), official standards bodies and technical reports, sector-specific project registries |
| Ranking and identity | [SCImago](https://www.scimagojr.com/), [Clarivate JCR](https://jcr.clarivate.com/), [Scopus Sources](https://www.scopus.com/sources), [Crossref](https://www.crossref.org/), [ISSN Portal](https://portal.issn.org/), publisher correction/retraction notices |

Find additional regional, language-specific, and interdisciplinary sources as relevant. Follow references backward and citations forward from reviews and closest papers. Use authorized scholarly APIs where possible. Aggregators and publishers overlap; publisher pages verify publication identity, not necessarily journal quartile.

## 2. Search design

- Define the field boundary, comparable scope, inclusion/exclusion criteria, ranking policy, and date cutoffs before counting.
- Build concept blocks: field/problem, method, application/system, outcomes. Expand with synonyms, acronyms, alternative spellings, historical terms and neighboring disciplinary terminology. Adapt Boolean operators and field filters for each source.
- Run broad mapping queries first; do not require the candidate method in every initial query. Run targeted queries for all comparable topics and subtopics. Search title/abstract/keywords where available, then full text/citations.
- Use a default rolling five-year mapping window and two-year recent subset, recording exact start and end dates. Search all available years for foundational studies and novelty counterexamples. Separate incomplete current calendar year from completed-year trend calculations or normalize exposure.
- Page through retrieved records where feasible. For truncated searches, partition by year or scope without overlap where possible; record limits. Never treat displayed hit estimates as screened counts.
- Log source/platform, URL, date, exact executed query, filters, available hits, retrieved records, access status, exclusions and limitations. Distinguish searched, partially searched, inaccessible and not applicable.
- Seek at least two independent discovery indexes plus relevant domain and publisher sources when accessible. Continue discovery/citation chasing until two consecutive expansion rounds reveal no new relevant source family or eligible work for the candidate, or report why saturation was not achieved. Saturation is operational, not a proof of exhaustive coverage.

## 3. Identity, authenticity, Q1 and quality

For each work, verify title, authors, publication date, DOI or stable identifier, official publication page, journal title and ISSN/eISSN, article type, publication status, correction/retraction status and access level. Check publisher and DOI metadata agree; resolve disagreements before counting. Exclude retracted works and predatory or impersonated venues.

Q1 is a journal ranking, not an article ranking. Default ranking system: SCImago SJR, relevant subject category, publication year. Use JCR or Scopus CiteScore instead only if the user specifies or the protocol explicitly fixes that alternative before counting; keep systems separate and do not cherry-pick. Record category, year, metric, quartile, evidence URL and verification date. Choose the relevant subject category before viewing quartiles; report conflicting categories or systems. Never infer Q1 from publisher reputation, impact factor, citation count or a journal's current best quartile. If the publication-year ranking is not yet released or accessible, record the latest verified year and mark provisional; exclude from verified publication-year-Q1 counts and final qualifying references unless the user explicitly changes the policy for the run.

Include relevant peer-reviewed journal research and reviews in the verified Q1 corpus; label types and count primary studies and reviews separately. Use primary studies as final anchors where possible. Evaluate rigor separately: design, assumptions, sample/data quality, baselines, validation, uncertainty, reproducibility, conflicts and relevance. Record exclusion reasons. A Q1 article may still have weak methodology.

Maintain an independent broad prior-art corpus (authentic conferences, other journal quartiles, preprints, theses, patents, standards and implementations). Label peer-review and publication status. This corpus is required to disprove novelty even in conference-heavy engineering/computing fields. Do not assign journal quartiles to conferences.

## 4. Deduplication and counts

Normalize DOI (case, URL prefixes, whitespace); use other stable identifiers and normalized title + author + year matching when DOI absent. Verify near-duplicates manually. Merge preprint and final article versions as one work; retain links and version lineage. Distinguish genuinely expanded studies; avoid counting the same study twice without explanation. Maintain source provenance and one unique work ID.

Let Q be the union of verified eligible unique Q1 works across all sources within the mapping window. For topic T, N_Q1(T) = number of unique works in Q assigned to T. Compute N_all(T) independently from the wider corpus. Use consistent inclusion rules across all topics. If multi-label classification is used, explicitly mark overlap; topic totals may exceed corpus size. For a partition use primary-topic assignments with an ambiguous category and justify them.

Build a taxonomy from titles/abstracts, subject expertise and review literature. Avoid incomparable levels (e.g., all robotics vs a single algorithm on one sensor). Validate synonyms and equivalent search effort. Provide per-topic/subtopic Q1 counts, primary/review split, broad counts, recent counts, coverage, dates and confidence. Report annual trends and changes in comparable periods; growth rates with zero baselines are undefined, not infinite. Record examples and assignment criteria. Rank low-density candidates only when coverage is adequate and comparable. If counts are sampled/truncated, label as observed lower bounds; do not declare a definitive least-researched topic on incomparable data.

## 5. Evidence ledger schema

Store in report or exportable tables: work_id, title, authors, year, DOI, publisher_url, source_ids, topic, subtopic, type, journal, ISSN, ranking_system, category, ranking_year, quartile, ranking_url, verified_date, retraction_check, quality_notes, full_text_access, inclusion_status, exclusion_reason, version_links. Source ledger: source_id, platform, URL, query, filters, searched_at, reported_hits, retrieved, screened, eligible, limitations. Preserve enough information to reproduce counts and trace every final claim.

Method reference: [PRISMA-S](https://doi.org/10.1186/s13643-020-01542-z). Quartile reference: [SCImago help](https://www.scimagojr.com/help.php).
