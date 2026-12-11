# Ingestion Guide

## Supported (planned)
- CSV, JSON (initial). JSON-LD/Turtle/RDF/XML can be added iteratively.

## Workflow (planned)
1. Upload dataset file via API/UI.
2. Preview rows and infer columns.
3. Create/update a field mapping (source field → ontology property/class rules).
4. Run ingestion job (validate, normalize, generate URIs, write RDF, record provenance).
5. Review errors and re-run after fixes.

## Mapping example
```json
{
  "source": "scientific_dataset",
  "mapping": {
    "species_name": "agro:hasScientificName",
    "accession_id": "agro:hasIdentifier",
    "country": "agro:collectedIn"
  }
}
```

## Notes
- Failed rows are reported with row number, field, and message.
- Originals are never overwritten silently; provenance links back to source records.
