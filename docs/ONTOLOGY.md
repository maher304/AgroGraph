# Ontology (AgroGraph)

See `ontology/agrograph.ttl` and `ontology/documentation/README.md`.

## Summary
- Base ontology IRI: `https://agrograph.org/ontology`
- Prefix: `agro: = https://agrograph.org/ontology#`
- Reused vocabularies: DC Terms, SKOS, PROV-O, Schema.org (where helpful)

## Core classes
- `agro:ScientificEntity`, `agro:PlantSpecies`, `agro:AnimalSpecies`, `agro:Germplasm`, `agro:Variety`, `agro:Accession`
- `agro:Organization`, `agro:GeographicLocation`, `agro:Dataset`, `agro:ResearchExperiment`, `agro:ScientificObservation`, `agro:MatchingAssertion`

## Identity policy
- `agro:possiblySameAs` for uncertain/similarity-based links (requires review)
- `owl:sameAs` only when identity is sufficiently established (not automatic)

(Expand this document as the ontology evolves.)
