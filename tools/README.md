# Optional data helpers

Node 22+, no external dependencies. Do not run these merely because a research session starts. Use when quantitative evidence materially helps or the user requests it. Never upload private exports, API keys or logs to this public repository.

## Bounded retrieval
- node tools/search.mjs openalex "query" 2021-01-01 2026-12-06 3 > openalex.json
- node tools/search.mjs crossref "query" 2021-01-01 2026-12-06 3 > crossref.json

Provider APIs may require a key/registration or impose quotas. Set OPENALEX_API_KEY or CROSSREF_MAILTO through your local environment as appropriate. Read current official API docs before real runs ([OpenAlex](https://docs.openalex.org/), [Crossref](https://www.crossref.org/documentation/retrieve-metadata/rest-api/)). Requests have bounded pagination, timeout and retry. Output distinguishes providerReportedHits, retrieved records and limitations. Extract each response's records array into a separate JSON file for dedup. Do not sum provider totals. A provider cursor finishing does not mean comprehensive scholarly coverage. Live API calls were not integration-tested in the V3 authoring run.

## Import, dedup and recovery
- node tools/data.mjs import export.csv "Scopus" > records.json
- node tools/data.mjs import export.ris "RIS" > records2.json
- node tools/data.mjs dedup records.json records2.json > groups.json
- node tools/data.mjs recovery seeds.json records.json

CSV default comma; optional final delimiter semicolon or tab. Recognized aliases include DOI/DO, title/TI/T1, year/PY/Y1, author/AU, stable ID/UT/AN and URL/UR. Review unsupported export headers; preserve raw input. Dedup groups exact DOI and source-scoped identifiers; flags conflicts and same title/year for manual review, never automatically merges versions. The observedIdentifierGroups value is not an eligible screened count. Complete screening and lineage review manually. Seed records use doi, eligible:boolean, searchable:boolean and must be assembled independently. Non-DOI seed recovery needs manual reconciliation. Report n/N, not true recall.

## Optional journal matching
node tools/data.mjs issn journals.json rankings.json 2025 "Engineering"
Normalize the downloaded ranking CSV to records with issn, year, category and quartile first; input journals contain issn. Match exact ISSN and explicit year/category, review ambiguous matches, verify source provenance before claiming Q1. No automatic quartile inference. No need to run for ordinary output.

## Offline tests
node tools/test.mjs exercises parsing, normalized DOI, exact dedup, conflict flagging, recovery and ISSN matching. No live network needed.
