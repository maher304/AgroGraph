# Entity Resolution

## Goals
Identify potentially related records across heterogeneous sources without unsafe automatic merges.

## Pipeline (planned)
- **Exact**: normalized identifiers, exact names/codes.
- **Symbolic**: normalization, token/Levenshtein/Jaro-Winkler style similarity.
- **Semantic** (optional): embeddings (SentenceTransformers), CPU-friendly, configurable.
- **Hybrid**: weighted combination with configurable weights.

## Outputs
For each candidate pair: field similarities, semantic score (if any), final score, explanation, decision category (`confirmed` / `potential_review` / `no_match`).

## Human review
Reviewers can confirm/reject/mark uncertain; decisions are audited. Only confirmed identity should lead to `owl:sameAs` (policy enforced in implementation). Uncertain links use `agro:possiblySameAs` or a `MatchingAssertion` with provenance.
