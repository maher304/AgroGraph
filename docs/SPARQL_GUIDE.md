# SPARQL Guide

## Endpoint (planned)
`POST /api/sparql/query` (read-only). Queries are validated, limited, and time-limited.

## Example
```sparql
PREFIX agro: <https://agrograph.org/ontology#>

SELECT ?germplasm ?identifier ?species
WHERE {
  ?germplasm a agro:Germplasm .
  ?germplasm agro:hasIdentifier ?identifier .
  OPTIONAL { ?germplasm agro:belongsToSpecies ?species . }
}
LIMIT 100
```

## Safety
- No SPARQL Update through public API.
- Result size capped by configuration.
