# AgroGraph — Project Plan (Master)

## Goal
Build a reproducible Knowledge Graph & Semantic Data Integration Platform for heterogeneous scientific/agricultural datasets (synthetic), with RDF/OWL + SPARQL + entity resolution + semantic search + provenance + validation + dashboard UI + Docker Compose.

## Scope (v1)
- Import CSV/JSON (and later JSON-LD/Turtle/RDF/XML where feasible) into a normalized relational store + RDF graph.
- Ontology: `ontology/agrograph.ttl` (custom AgroGraph terms, reuse DC/SKOS/PROV-O/schema.org where appropriate).
- RDF storage abstraction: RDFLib-backed graph (file/dir persistence) with optional Fuseki service in compose (design for later swap).
- SPARQL query execution (read-only), query validation/limits/timeouts.
- Entity resolution: exact + symbolic + semantic (sentence-transformers, optional FAISS), configurable hybrid scores, human review + audit trail.
- Semantic/hybrid search (keyword + RDF + embeddings).
- Provenance (PROV-O aligned records + traceability).
- SHACL validation (pySHACL) with reports.
- FastAPI backend + React/TS/Vite frontend + Postgres.
- Docker Compose end-to-end.

## Phases (aligned to MASTER PROMPT)
1. **Repo + architecture**: scaffold folders, configs, docs stubs, env example, tooling.
2. **Ontology + RDF core**: TTL, namespaces, URI rules, RDF helpers, serialization.
3. **Ingestion**: upload/preview/mapping/normalize/validate/RDF gen/provenance.
4. **SPARQL + graph storage**: persistence layer, query API, templates.
5. **Entity resolution**: pipelines, scoring, review workflow, `possiblySameAs`/`sameAs` policy.
6. **Semantic search**: keyword + RDF + embeddings + hybrid + NL→SPARQL (optional fallback).
7. **Frontend**: all pages wired to real APIs.
8. **Evaluation**: synthetic datasets + ground truth + metrics scripts.
9. **Testing + Docker**: unit/integration, compose verification.
10. **Docs + polish**: README, docs/*.md, limitations, runbook.

## Non-goals (v1)
- No paid external APIs required.
- No automatic merging/`owl:sameAs` on uncertain pairs.
- No claim of real INRAE data/results; all sample data synthetic unless stated.
- No GPU required.

## Risks & mitigations
- **pySHACL/RDFLib version drift**: pin versions, add smoke tests.
- **Embedding model download**: make optional, CPU default, clear errors/fallback.
- **Large graph viz**: limit nodes/edges, filters, pagination.
- **Fuseki integration complexity**: start with RDFLib persistence, add Fuseki as optional profile later (documented).

## Deliverables checklist (must match Definition of Done)
See `TASKS.md` and README “Definition of Done”.
