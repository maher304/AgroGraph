# Data Model

## Relational (PostgreSQL)
Planned tables (to be implemented): datasets, dataset_files, mapping_configs, ingestion_jobs, ingestion_errors, entities (cache/index), entity_resolution_candidates, entity_resolution_reviews, provenance_records, users (optional).

## RDF Graph
- Source of truth for semantic relationships and entity descriptions.
- Serialized/default persistence: Turtle at `data/rdf/agrograph.ttl` (configurable).
- URIs under `https://agrograph.org/resource/...`.

## Separation of concerns
- Postgres holds operational metadata, job state, review workflows, and audit trails.
- RDF holds the Knowledge Graph triples and ontology-aligned semantics.
