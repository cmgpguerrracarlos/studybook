---
id: dev20-06
slug: record-locking-and-data-skew
title: Record Locking and Data Skew
summary: Reduce contention through deterministic ordering, short transactions, and distribution-aware modeling.
module: scale-and-async
moduleTitle: Governor Limits, Bulkification, Asynchronous Apex, and Large-Data Patterns
track: developer
level: advanced
order: 6
objectives: [Recognize lock contention, Explain ownership and lookup skew, Design retry-safe updates]
prerequisites: [dev20-02, dev19-03]
tags: [locking, data-skew, concurrency, performance]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Record Locking Cheat Sheet
    url: https://developer.salesforce.com/blogs/2014/07/record-locking-cheat-sheet
---

# Record Locking and Data Skew

Concurrent transactions lock records to protect consistency. Updates can also lock related parents because of sharing, rollups, or relationship maintenance. Contention appears as lock errors, slow jobs, and uneven throughput.

## Reduce lock duration

Query and calculate before DML where safe, avoid callouts in the critical path, and update records in a consistent order. Split unrelated work into separate transactions. When retrying a lock failure, use bounded attempts with backoff and an idempotent operation.

```apex
casesToUpdate.sort(); // Prefer a documented comparator for the intended stable key.
Database.SaveResult[] results = Database.update(casesToUpdate, false);
```

The comment matters: relying on an incidental object ordering is not a concurrency design.

## Skew

Ownership skew concentrates many records under one user. Lookup skew concentrates many children under one parent. Both can intensify sharing or parent locks. Distribute ownership when business semantics allow, avoid unnecessary parent updates, and consider whether the relationship is required.

> **Common mistake:** Increasing parallelism to fix a locking bottleneck. More workers can create more transactions competing for the same hot parent.

## Diagnose

Correlate failures by object, parent key, job, and time. Reproduce with realistic relationship distribution. A test with a million evenly distributed records will not expose one account with hundreds of thousands of children.

`FOR UPDATE` intentionally locks selected rows and is useful for narrow serialized decisions, but it can increase contention and must be kept inside a short transaction.

> **Field note:** Optimize the hottest relationship, not just the slowest code line.

## Summary

Locking is a data-shape and concurrency problem. Shorten transactions, order updates, distribute hot relationships, and retry only with bounded, idempotent logic.

## References

- [Record Locking Cheat Sheet](https://developer.salesforce.com/blogs/2014/07/record-locking-cheat-sheet)
