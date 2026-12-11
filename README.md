# AgroGraph

Knowledge Graph & Semantic Data Integration Platform (research prototype). Integrates heterogeneous agricultural/scientific datasets into RDF/OWL with SPARQL, entity resolution (with human review), semantic search, provenance, and SHACL validation.

## Status
Early scaffold: backend (FastAPI), frontend (React+Vite+TS+Tailwind), ontology (`ontology/agrograph.ttl`), Docker Compose. Many features are planned/in-progress per `TASKS.md`.

## Quick start (Docker)
```bash
cp .env.example .env
docker compose up --build
```
- Frontend: http://localhost:3000
- Backend API docs: http://localhost:8000/docs
- Health: http://localhost:8000/api/health

## Local dev (backend)
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Local dev (frontend)
```bash
cd frontend
npm install
npm run dev
```

## Key paths
- Ontology: `ontology/agrograph.ttl`
- Synthetic datasets: `datasets/synthetic/` (to be added)
- Docs: `docs/`, `PROJECT_PLAN.md`, `ARCHITECTURE.md`, `TASKS.md`

## Principles (important)
- No automatic merge of uncertain entities; use `agro:possiblySameAs` and human review. `owl:sameAs` only after sufficient evidence (policy to enforce in code).
- No paid APIs required. Embeddings are optional (CPU-capable), disabled by default.

## License
TBD (add before publishing).
