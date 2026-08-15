---
id: dev20-03
slug: future-and-queueable-apex
title: Future and Queueable Apex
summary: Move durable work to a new transaction and design queueable jobs for retries and observability.
module: scale-and-async
moduleTitle: Governor Limits, Bulkification, Asynchronous Apex, and Large-Data Patterns
track: developer
level: intermediate
order: 3
objectives: [Choose queueable or future execution, Pass durable job inputs, Design idempotent retries]
prerequisites: [dev20-02]
tags: [queueable, future, async-apex, callouts]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Queueable Apex
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_queueing_jobs.htm
  - title: Future Methods
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_invoking_future_methods.htm
---

# Future and Queueable Apex

Asynchronous Apex creates a later transaction with its own limits. It is useful for callouts after DML, work that need not block the user, and durable processing. Queueable Apex is generally more expressive than future methods because it supports structured inputs, job IDs, and chaining.

```apex
public class IncidentSyncJob implements Queueable, Database.AllowsCallouts {
    private Set<Id> caseIds;
    public IncidentSyncJob(Set<Id> caseIds) { this.caseIds = caseIds.clone(); }

    public void execute(QueueableContext context) {
        List<Case> current = [SELECT Id, Status FROM Case WHERE Id IN :caseIds];
        IncidentGateway.send(current);
    }
}
```

Pass IDs or compact immutable values, then requery current state. Serialized sObjects may be stale when the job runs.

## Delivery semantics

Jobs can be delayed, fail, or be retried by application logic. External effects need an idempotency key and recorded status. Chaining can model sequential stages, but unbounded chains create operational opacity and consume async capacity.

> **Common mistake:** Enqueueing one job per trigger record. Aggregate work into bounded batches and respect enqueue limits.

Future methods remain relevant in existing code and specific signatures, but have more restrictive parameters and orchestration. Do not migrate mechanically; preserve transaction and retry semantics.

## Observability

Store a correlation ID, job ID, attempt, and sanitized failure category when the business needs supportability. Provide an operator action for terminal failures. Never log credentials or entire sensitive payloads.

> **Field note:** Async is a consistency choice. Tell users whether a screen means “accepted for processing” or “completed.”

## Summary

Use queueable jobs for durable, observable work across transactions. Pass stable inputs, requery, batch enqueue operations, and make external processing idempotent.

## References

- [Queueable Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_queueing_jobs.htm)
- [Future Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_invoking_future_methods.htm)
