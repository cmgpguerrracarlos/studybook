---
id: dev18-07
slug: apex-architecture-case-study
title: Apex Architecture Case Study
summary: Assemble trigger, selector, policy, service, and async boundaries for a realistic escalation workflow.
module: apex-language
moduleTitle: Apex Language, Object-Oriented Design, Services, Triggers, and Transactions
track: developer
level: advanced
order: 7
objectives: [Partition a use case into cohesive components, Preserve bulk and security behavior end to end, Identify synchronous and asynchronous boundaries]
prerequisites: [dev18-04, dev18-05, dev18-06]
tags: [apex, architecture, triggers, services, case-study]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Apex Enterprise Patterns
    url: https://developer.salesforce.com/docs/atlas.en-us.apex_patterns_dsl.meta/apex_patterns_dsl/apex_patterns_intro.htm
  - title: Queueable Apex
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_queueing_jobs.htm
---

# Apex Architecture Case Study

Suppose escalated Cases must be scored from account tier and case age, assigned to a queue, and sent to an external incident platform. The design must handle bulk updates, retries, permissions, and transaction rollback.

## Partition the responsibilities

The Case trigger detects a transition into `Escalated` and passes IDs to `EscalationService`. A selector queries Cases and Accounts in one operation. `EscalationPolicy` calculates score and target queue without DML. The service performs record updates atomically, then enqueues a callout job containing stable IDs—not an oversized graph of stale sObjects.

```apex
public with sharing class EscalationService {
    public static void escalate(Set<Id> caseIds) {
        List<Case> cases = CaseSelector.forEscalation(caseIds);
        List<Case> updates = new List<Case>();
        for (Case item : cases) {
            EscalationDecision decision = EscalationPolicy.evaluate(item);
            updates.add(new Case(
                Id = item.Id,
                Priority = decision.priority,
                OwnerId = decision.ownerId
            ));
        }
        update updates;
        System.enqueueJob(new IncidentSyncJob(caseIds));
    }
}
```

The production implementation must enforce its chosen CRUD/FLS contract and ensure queue IDs come from stable configuration rather than hard coding.

## Reason about failure

If the DML fails, the queueable enqueue is rolled back with the transaction. If the external call later fails, the Case updates remain committed. The async job should record a correlation or idempotency key, classify retryable errors, and expose final failures to operations. It must requery current data because state may change between transactions.

> **Field note:** Draw a line around each transaction and list what can be rolled back inside it. Anything beyond the line needs idempotency or compensation.

## Prevent recursion and duplication

The trigger checks that Status changed into `Escalated`. Updating Owner and Priority does not satisfy that condition on re-entry. The external message uses a unique event key derived from a durable sync record, so job retries do not create duplicate incidents.

## Test the architecture

Tests cover one Case, a bulk collection, already-escalated records, accounts with missing configuration, DML failure, unauthorized access, and async callout success and failure. Policy tests require no DML. Service tests create records and assert updates plus the queued effect. Callout tests use `HttpCalloutMock`.

> **Common mistake:** Mocking every internal class until the test proves only that mocks were called. Keep pure policy tests isolated, but include service tests across real selectors and DML.

## Evolution

If Flow later becomes the entry point, an invocable adapter can call the same service. If scoring changes frequently, configuration may move to Custom Metadata Types while the policy retains validation and defaults. If volume exceeds synchronous limits, the entry point can stage work for async processing without changing the domain outcome.

## Summary

The design assigns one responsibility to each component and makes the transaction boundary visible. Bulk inputs, stable configuration, requerying in async work, idempotent integration, and layered tests turn a trigger requirement into maintainable platform behavior.

## References

- [Apex Enterprise Patterns](https://developer.salesforce.com/docs/atlas.en-us.apex_patterns_dsl.meta/apex_patterns_dsl/apex_patterns_intro.htm)
- [Queueable Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_queueing_jobs.htm)
