---
id: dev20-04
slug: batch-apex
title: Batch Apex for Large Datasets
summary: Process large record sets in bounded transactions with restart-aware state and failure reporting.
module: scale-and-async
moduleTitle: Governor Limits, Bulkification, Asynchronous Apex, and Large-Data Patterns
track: developer
level: advanced
order: 4
objectives: [Implement batch lifecycle methods, Choose a scope size, Design restartable processing]
prerequisites: [dev20-03, dev19-03]
tags: [batch-apex, large-data-volumes, async-apex, operations]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Batch Apex
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_batch_interface.htm
---

# Batch Apex for Large Datasets

Batch Apex divides a large dataset into scopes, each executed in a separate transaction. It is appropriate when work exceeds one transaction and can be processed in independent chunks.

```apex
public class CloseStaleCases implements Database.Batchable<SObject> {
    public Database.QueryLocator start(Database.BatchableContext context) {
        return Database.getQueryLocator([
            SELECT Id, Status FROM Case
            WHERE IsClosed = false AND LastActivityDate < LAST_N_DAYS:365
        ]);
    }

    public void execute(Database.BatchableContext context, List<Case> scope) {
        for (Case item : scope) item.Status = 'Closed';
        update scope;
    }

    public void finish(Database.BatchableContext context) { }
}
```

Real policy should consider missing activity and authorization requirements. Each `execute` must be bulkified and safe to rerun.

## Scope and failure

Smaller scopes reduce heap and lock exposure but increase transaction overhead. Larger scopes improve throughput until per-scope work approaches limits. Measure with production-shaped data. A failed scope does not imply every earlier scope rolled back, so record outcomes or make the operation idempotent.

`Database.Stateful` preserves instance state between scopes but adds serialization cost and is not a substitute for durable progress records.

> **Common mistake:** Sending one completion email from `finish` while ignoring failed scopes. “Job completed” and “all business records succeeded” are different facts.

## Scheduling

Schedule batch work for a business window and prevent overlapping runs when they would contend. Monitor async capacity, job failures, and stale progress. Chaining from `finish` should be bounded and operationally visible.

> **Field note:** Persist a run record when operators need counts, errors, ownership, and restart controls beyond the platform job view.

## Summary

Batch Apex scales by creating many bounded transactions. Choose scope size empirically, make each scope restartable, and distinguish platform job completion from business completeness.

## References

- [Using Batch Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_batch_interface.htm)
