---
id: dev18-05
slug: transaction-control-and-savepoints
title: Transactions, Savepoints, and Partial Success
summary: Control atomicity, rollback, and per-record outcomes without hiding data integrity failures.
module: apex-language
moduleTitle: Apex Language, Object-Oriented Design, Services, Triggers, and Transactions
track: developer
level: advanced
order: 5
objectives: [Explain Apex atomicity, Use savepoints for a defined recovery boundary, Process Database results safely]
prerequisites: [dev18-03, dev18-04]
tags: [apex, transactions, savepoints, dml]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Transaction Control
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_transaction_control.htm
  - title: Database Class Methods
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_database.htm
---

# Transactions, Savepoints, and Partial Success

An Apex transaction groups operations into a unit. If an unhandled exception occurs, database changes are normally rolled back. This atomic behavior protects invariants, but integrations and batch processes sometimes need explicit partial-success handling.

## Atomic DML

Statements such as `insert records` are all-or-none. If one record fails validation, the statement throws and none of its records are inserted. Use this when records represent one business commitment.

Database methods can return one result per record:

```apex
Database.SaveResult[] results = Database.update(casesToUpdate, false);
for (Integer i = 0; i < results.size(); i++) {
    if (!results[i].isSuccess()) {
        for (Database.Error error : results[i].getErrors()) {
            failures.add(new Failure(casesToUpdate[i].Id, error.getMessage()));
        }
    }
}
```

Partial success is not automatic resilience. The service must store or return failures, decide whether successful records may remain committed, and support safe retry.

> **Common mistake:** Using `allOrNone=false` and ignoring `SaveResult`. This converts visible failures into silent data loss.

## Savepoints

A savepoint marks a position in the current transaction; rollback reverses database work after it. Use it when a larger operation has a clear compensating boundary.

```apex
Savepoint checkpoint = Database.setSavepoint();
try {
    insert invoice;
    insert invoiceLines;
} catch (DmlException ex) {
    Database.rollback(checkpoint);
    throw ex;
}
```

Savepoints and rollback have governor and object-state implications. IDs assigned after a savepoint can remain on in-memory objects even after rollback, so do not reuse those objects as if the rows existed.

## External effects

A database rollback cannot unsend an email delivered externally or reverse a remote API side effect. Separate external communication with asynchronous work after a committed state, and use an idempotency key so retries do not duplicate the remote action. Platform events and queueable jobs can support this pattern, but their enqueue and publish semantics must be understood.

## Locks and concurrency

Transactions can contend for the same records. Keep lock duration short, update records in consistent order, and avoid callouts while holding a design-level dependency on locked data. `FOR UPDATE` is a specialized tool when serialized access is needed; it does not replace an idempotent algorithm.

> **Field note:** Define the invariant first—for example, “one active entitlement per account”—then choose validation, unique keys, locking, or sequencing that enforces it under concurrency.

## Summary

Choose atomic DML for indivisible business work and partial Database methods only with complete result handling. Savepoints provide local rollback, while external effects require asynchronous, idempotent designs beyond database atomicity.

## References

- [Apex Transaction Control](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_transaction_control.htm)
- [Database Class Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_database.htm)
