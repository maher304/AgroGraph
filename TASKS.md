# AgroGraph — Tasks (Living Checklist)

## Phase 1 — Repo & architecture
- [x] Inspect workspace (done)
- [x] Create folder tree
- [x] Add `.gitignore`, `.env.example`
- [x] Add root docs stubs (`README.md`, `docs/*`)
- [x] Backend scaffold (FastAPI) + deps
- [x] Frontend scaffold (Vite+React+TS+Tailwind)
- [x] Dockerfiles + `docker-compose.yml`

## Phase 2 — Ontology & RDF core
- [x] `ontology/agrograph.ttl` with namespaces + classes/properties
- [ ] Example files in `ontology/examples/`
- [x] RDF service: load ontology (basic), generate URIs, serialize (TTL/JSON-LD/RDF/XML) — partial
- [x] Tests for ontology load (basic) — partial

## Phase 3 — Ingestion
- [ ] DB models/migrations strategy (SQLAlchemy)
- [ ] Dataset upload + metadata listing
- [ ] Preview + schema detection (CSV/JSON)
- [ ] Mapping config CRUD/versioning
- [ ] Normalization + validation + error reports
- [ ] RDF generation + persistence
- [ ] Provenance records per ingested record/activity
- [ ] Ingestion job status API

## Phase 4 — SPARQL + graph storage
- [ ] RDF store abstraction (RDFLib default)
- [ ] SPARQL query endpoint (read-only, validate, limit, timeout)
- [ ] Query templates + examples API
- [ ] Graph neighborhood API for explorer

## Phase 5 — Entity resolution
- [ ] Exact + symbolic matchers
- [ ] Semantic embeddings (SentenceTransformers, optional FAISS), env-configured
- [ ] Hybrid scorer + configurable weights
- [ ] Candidate generation + persistence
- [ ] Review workflow (confirm/reject/uncertain) + audit
- [ ] Apply reviewed relations (`possiblySameAs`, guarded `sameAs` policy)

## Phase 6 — Semantic search
- [ ] Keyword search over relational + literals
- [ ] RDF literal/property search
- [ ] Embedding search
- [ ] Hybrid ranking
- [ ] Optional NL→SPARQL (guarded, fallback deterministic)

## Phase 7 — Frontend
- [ ] Layout + routing + API client
- [ ] Dashboard (real stats)
- [ ] Dataset management
- [ ] Ontology explorer
- [ ] Graph explorer
- [ ] Entity resolution UI
- [ ] SPARQL workbench
- [ ] Semantic search
- [ ] Provenance explorer
- [ ] Analytics

## Phase 8 — Evaluation
- [ ] Synthetic datasets (>=3 x ~100) + schema variants
- [ ] Ground truth file(s)
- [ ] Evaluation scripts + metrics (P/R/F1/acc/FPR/FNR/confusion)
- [ ] Export CSV/JSON + charts notes

## Phase 9 — Testing & Docker
- [ ] Backend unit/integration tests (pytest)
- [ ] Frontend basic tests (optional if time) or smoke scripts
- [ ] `docker compose up --build` verified
- [ ] Healthchecks OK

## Phase 10 — Docs
- [ ] README complete
- [ ] `docs/ONTOLOGY.md`, `DATA_MODEL.md`, `INGESTION_GUIDE.md`, `ENTITY_RESOLUTION.md`, `SPARQL_GUIDE.md`, `EVALUATION.md`, `ARCHITECTURE.md`
- [ ] Record limitations + next steps

