---
id: dev19-01
slug: soql-foundations
title: SOQL Foundations
summary: Query Salesforce records with explicit fields, filters, ordering, and limits.
module: data-access
moduleTitle: SOQL, SOSL, DML, Data Access Security, and Dynamic Queries
track: developer
level: beginner
order: 1
objectives: [Write explicit SOQL queries, Use bind variables safely, Interpret null filtering and ordering]
prerequisites: [dev18-01]
tags: [soql, apex, queries, data]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: SOQL and SOSL Reference
    url: https://developer.salesforce.com/docs/platform/soql-sosl/overview
  - title: SOQL SELECT Syntax
    url: https://developer.salesforce.com/docs/platform/soql-sosl/references/soql-select
---

# SOQL Foundations

Salesforce Object Query Language retrieves records and relationships from the platform database. SOQL resembles SQL `SELECT`, but it follows the Salesforce object model and does not provide arbitrary relational joins.

## Query only what the use case needs

```soql
SELECT Id, Subject, Status, AccountId
FROM Case
WHERE Status != 'Closed' AND CreatedDate = LAST_N_DAYS:30
ORDER BY CreatedDate DESC
LIMIT 200
```

Explicit fields reduce heap use and clarify the contract. `LIMIT` protects interactive use cases but must not silently truncate a process that promises completeness. Stable pagination needs a deterministic ordering and usually a keyset strategy rather than a growing `OFFSET`.

In Apex, bind variables keep values separate from query syntax:

```apex
Set<String> statuses = new Set<String>{ 'New', 'Working' };
List<Case> cases = [
    SELECT Id, Subject, Status
    FROM Case
    WHERE Status IN :statuses
];
```

> **Common mistake:** Concatenating a user-entered status into dynamic SOQL. Bind values whenever a value position permits them.

## Filters and nulls

Combine predicates with parentheses when mixing `AND` and `OR`. Date literals run relative to platform rules and are often clearer than manually calculated ranges. A null relationship or field can change whether a record matches, so test missing-data cases.

Aggregate queries summarize data:

```soql
SELECT Status, COUNT(Id) total
FROM Case
GROUP BY Status
```

In Apex, aggregate rows are `AggregateResult` values and aliases such as `total` are retrieved dynamically. Cast carefully and keep aliases descriptive.

## Limits and exceptions

A query assigned to one sObject throws if it returns zero or multiple rows. Prefer a list when absence is valid. All queries in a transaction share row and statement limits, including automation invoked later.

> **Field note:** A query is part of the service contract. Document whether zero records is normal, whether results are complete, and which order callers may rely on.

## Summary

Good SOQL selects explicit fields, binds values, uses intentional filters and ordering, and makes completeness and absence semantics visible. Query design is both correctness and resource design.

## References

- [SOQL and SOSL Reference](https://developer.salesforce.com/docs/platform/soql-sosl/overview)
- [SOQL SELECT Syntax](https://developer.salesforce.com/docs/platform/soql-sosl/references/soql-select)
