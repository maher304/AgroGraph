# AgroGraph Ontology Notes

## Namespaces
- AgroGraph ontology: `https://agrograph.org/ontology#` (prefix `agro:`)
- Resources: `https://agrograph.org/resource/` (prefix `agrores:` in data exports when used)
- Reused: Dublin Core Terms (`dc:`), SKOS (`skos:`), PROV-O (`prov:`), Schema.org (`schema:`)

## Design principles
- Keep classes/properties minimal and extensible.
- Separate **possible identity** (`agro:possiblySameAs`) from confirmed identity (`owl:sameAs`).
- Provenance is recorded in relational store and mirrored with PROV-O terms in RDF where applicable.

## Core classes
See `ontology/agrograph.ttl`: ScientificEntity, PlantSpecies, AnimalSpecies, Germplasm, Variety, Accession, Organization, GeographicLocation, Dataset, ResearchExperiment, ScientificObservation, MatchingAssertion.

## URI strategy (implementation)
- Species: `.../resource/species/<slug>`
- Germplasm/Accession: `.../resource/germplasm/<slug>` or include source prefix
- Organization: `.../resource/organization/<slug>`
- Location: `.../resource/location/<slug>`
Slugs are derived from normalized labels; collisions get a short hash suffix.
