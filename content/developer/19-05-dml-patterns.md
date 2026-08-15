---
id: dev19-05
slug: dml-and-upsert-patterns
title: DML and Upsert Patterns
summary: Insert, update, delete, and upsert records with bulk outcomes and stable external keys.
module: data-access
moduleTitle: SOQL, SOSL, DML, Data Access Security, and Dynamic Queries
track: developer
level: intermediate
order: 5
objectives: [Choose a DML operation, Use external IDs for idempotent upsert, Reconcile partial results]
prerequisites: [dev18-05, dev19-01]
tags: [dml, upsert, external-ids, transactions]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: DML Statements
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_dml.htm
---

# DML and Upsert Patterns

DML turns an in-memory record collection into database changes. Good DML design connects operation semantics, transaction atomicity, external identity, and automation side effects.

## Choose the operation

`insert` creates records, `update` changes existing IDs, `delete` moves records to the recycle bin where supported, and `undelete` restores them. `upsert` selects insert or update from an ID or external ID field. `merge` combines supported records under platform rules.

```apex
List<Account> incoming = new List<Account>();
for (ImportRow row : rows) {
    incoming.add(new Account(
        Source_Key__c = row.customerKey,
        Name = row.customerName
    ));
}
Database.UpsertResult[] results = Database.upsert(
    incoming,
    Account.Fields.Source_Key__c,
    false
);
```

An external ID makes retry behavior predictable. It should be stable, normalized, and unique when the integration expects one Salesforce record per source record.

> **Common mistake:** Querying by name to decide between insert and update. Names change and are rarely unique identifiers.

## Reconcile every result

For partial success, match each result to its input by list index, record success or errors, and persist a retryable outcome. Classify validation errors separately from transient locking or transport problems. Blind retries can repeatedly fail or duplicate downstream work.

DML invokes triggers, flows, validation, sharing recalculation, and other platform behavior. A single statement can consume substantial limits after automation runs. Keep ownership of field updates clear and include composed automation in tests.

## Relationships

Insert parents before children when children need generated IDs, or use supported external-ID relationship techniques. Avoid DML in nested loops; construct graphs in memory, save a collection, map results, then save dependents.

> **Field note:** Treat import code as a reconciliation system. Store source key, attempt, outcome, and actionable error without storing sensitive payloads unnecessarily.

## Summary

Use bulk DML, external IDs for durable identity, and explicit partial-result handling. Remember that every DML statement activates the platform transaction, not merely a row write.

## References

- [Apex DML Statements](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_dml.htm)
