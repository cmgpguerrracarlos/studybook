---
id: dev19-03
slug: selective-soql-and-large-data-volumes
title: Selective SOQL and Large Data Volumes
summary: Design filters and pagination that remain useful as Salesforce data grows.
module: data-access
moduleTitle: SOQL, SOSL, DML, Data Access Security, and Dynamic Queries
track: developer
level: advanced
order: 3
objectives: [Explain query selectivity, Design keyset pagination, Diagnose data-skew-sensitive queries]
prerequisites: [dev19-02]
tags: [soql, performance, selectivity, large-data-volumes]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Database Query and Search Optimization Cheat Sheet
    url: https://developer.salesforce.com/blogs/2013/07/maximizing-the-performance-of-force-com-soql-reports-and-list-views
  - title: Query Plan Tool
    url: https://help.salesforce.com/s/articleView?id=sf.perfQueryPlan.htm&type=5
---

# Selective SOQL and Large Data Volumes

A query that works with ten thousand records can become slow or fail when an object contains millions. Selectivity describes whether filters let the platform narrow candidates efficiently, often through an index.

## Filter from business boundaries

Prefer indexed, discriminating fields such as IDs, external IDs, ownership, or selective dates when they match the requirement. Avoid leading-wildcard searches and filters that match most rows. Index behavior and selectivity thresholds are platform-managed and data-dependent; inspect the Query Plan rather than relying on folklore.

```soql
SELECT Id, Status, LastModifiedDate
FROM Case
WHERE AccountId = :accountId
  AND IsClosed = false
  AND LastModifiedDate >= :watermark
ORDER BY LastModifiedDate, Id
LIMIT 200
```

The compound ordering supports a stable continuation token containing both `LastModifiedDate` and `Id` when timestamps tie.

## Keyset pagination

Large `OFFSET` values require the database to walk past earlier rows and have platform limits. Keyset pagination asks for records after the last seen key:

```soql
WHERE (LastModifiedDate > :lastTime)
   OR (LastModifiedDate = :lastTime AND Id > :lastId)
ORDER BY LastModifiedDate, Id
LIMIT 200
```

Dynamic construction must preserve bind variables and allowlisted fields. If records change during traversal, define whether the consumer needs a consistent snapshot or an incremental feed.

> **Common mistake:** Adding `LIMIT 50000` to a nonselective query. A limit constrains output; it does not guarantee an efficient access path.

## Data skew

Ownership skew, lookup skew, and very large parent-child concentrations can increase locking and query cost. Spread ownership where business rules permit, avoid unnecessary updates to highly connected parents, and test with realistic distributions—not just realistic row counts.

Use asynchronous processing and chunking for complete scans. Batch Apex query locators support large datasets, while Bulk API is appropriate for external high-volume data operations. Select the mechanism from the transaction goal.

> **Field note:** Capture representative query plans and timings before a release that changes major filters or data distribution. Performance is a property of source plus production-shaped data.

## Summary

Scalable SOQL begins with selective business filters, deterministic keyset pagination, and awareness of skew. Diagnose with platform tools and representative data rather than tuning from syntax alone.

## References

- [SOQL Performance Guidance](https://developer.salesforce.com/blogs/2013/07/maximizing-the-performance-of-force-com-soql-reports-and-list-views)
- [Query Plan Tool](https://help.salesforce.com/s/articleView?id=sf.perfQueryPlan.htm&type=5)
