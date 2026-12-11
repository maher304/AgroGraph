# AgroGraph — Architecture (Draft)

## High-level
```
[React + Vite + TS] <-> [FastAPI]
                         |-- Postgres (metadata, datasets, jobs, users/auth records, review decisions, embeddings index refs)
                         |-- RDF store abstraction
                              |-- RDFLib Graph persisted to disk (default)
                              |-- (optional) Apache Jena Fuseki (SPARQL endpoint) — future/compose optional
                         |-- File storage (uploads, processed, mappings, synthetic) under ./datasets and ./data
```

## Backend modules (suggested)
- `app/api/*`: routers (health, datasets, ingestion, entities, entity_resolution, sparql, search, ontology, provenance, analytics)
- `app/core/*`: config, logging, security deps (basic API key/JWT optional for admin ops)
- `app/models/*`: SQLAlchemy models
- `app/schemas/*`: Pydantic schemas
- `app/services/ontology/*`: load/validate ontology, class/property introspection
- `app/services/rdf/*`: URI rules, graph builder, serializers (TTL/JSON-LD/RDF/XML), RDF store wrapper
- `app/services/ingestion/*`: parsing, mapping engine, normalization, validation, job orchestration
- `app/services/sparql/*`: query validation, execution, templates, limits/timeouts
- `app/services/entity_resolution/*`: exact/symbolic/semantic/hybrid, scoring, review
- `app/services/semantic_search/*`: keyword + RDF literal search + embeddings + hybrid
- `app/services/provenance/*`: PROV-O records, trace queries
- `app/repositories/*`: DB access

## RDF & IDs
- Base namespace: `https://agrograph.org/`
- Ontology namespace: `https://agrograph.org/ontology#` (or `/ontology/` — document choice; keep stable)
- Resources: `https://agrograph.org/resource/<type>/<slug-or-id>`
- URI generation: deterministic slugs from normalized key fields + fallback hash; never reuse URIs incorrectly.
- RDF store: default RDFLib `Dataset/Graph` persisted (e.g., Turtle/Trigs in `data/rdf/`), with `Store` abstraction for future triple store.

## Data stores
- **Postgres**: datasets, raw file refs, mapping configs (versioned), ingestion jobs + errors, entities metadata cache (optional), entity-resolution candidates/reviews, users (if auth), provenance records (relational mirror) as needed.
- **RDF**: source of truth for semantic graph (triples). APIs expose both graph views and relational summaries.

## Security & ops
- `.env` for config; no secrets in repo.
- CORS restricted by env.
- Destructive/admin endpoints protected (API key or simple auth) — document clearly.
- SPARQL endpoint: read-only by default; reject UPDATE/LOAD/DELETE forms.
- Logging structured; request IDs where helpful.

## Frontend
- Vite + React + TS + Tailwind + React Router + TanStack Query.
- Pages: Dashboard, Datasets, Graph Explorer (React Flow/Cytoscape), Ontology Explorer, Entity Resolution, SPARQL Workbench, Semantic Search, Provenance, Analytics.
- All data from API; no hardcoded demo numbers in production views.

## Deployment
- `docker-compose.yml`: `db` (postgres), `backend`, `frontend`, optional `fuseki` profile/service.
- Healthchecks, named volumes.

## Observability (lightweight)
- `/api/health` checks DB + RDF store load.
- Job status endpoints for ingestion/ER.

## Open decisions to document
- Final ontology namespace IRI.
- RDF persistence format (single TTL vs directory of named graphs).
- Auth approach for v1 (simple API key vs full JWT). 

