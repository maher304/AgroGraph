# Evaluation

## Approach (planned)
- Synthetic heterogeneous datasets with labeled ground truth (true pairs, hard negatives, incomplete records).
- Compare: exact, symbolic, semantic, hybrid.
- Metrics: Precision, Recall, F1, Accuracy, FPR, FNR, confusion matrix.
- Also report: candidate counts, reduction ratio, runtime (and memory if feasible).

## Rules
- Tune thresholds on a dev split, not on test.
- Clearly label all results as synthetic-data evaluation unless run on real licensed data.
