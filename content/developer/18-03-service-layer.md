---
id: dev18-03
slug: apex-service-layer
title: Designing an Apex Service Layer
summary: Centralize use-case orchestration and return clear outcomes across triggers, UI, Flow, and APIs.
module: apex-language
moduleTitle: Apex Language, Object-Oriented Design, Services, Triggers, and Transactions
track: developer
level: intermediate
order: 3
objectives: [Define service boundaries around use cases, Separate orchestration from querying and policy, Design stable result contracts]
prerequisites: [dev18-02]
tags: [apex, service-layer, architecture, error-handling]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Apex Enterprise Patterns Service Layer
    url: https://developer.salesforce.com/docs/atlas.en-us.apex_patterns_dsl.meta/apex_patterns_dsl/apex_patterns_dsl_service_layer.htm
  - title: Apex Developer Guide
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_intro.htm
---

# Designing an Apex Service Layer

A service layer exposes business use cases independently of the entry point. A trigger, Lightning controller, scheduled job, or REST resource can call the same service rather than reimplementing validation and updates.

## Define the transaction boundary

Service methods should describe an action—`closeCases`, `renewContracts`, `calculateQuotes`—and accept collections where bulk entry is possible. They coordinate selectors, policies, and DML while keeping UI-specific concerns outside.

```apex
public with sharing class CaseClosureService {
    public class Result {
        @AuraEnabled public Set<Id> closedIds = new Set<Id>();
        @AuraEnabled public Map<Id, String> errors = new Map<Id, String>();
    }

    public static Result closeCases(Set<Id> caseIds) {
        Result result = new Result();
        List<Case> updates = new List<Case>();
        for (Case item : [SELECT Id, Status FROM Case WHERE Id IN :caseIds]) {
            if (item.Status == 'Closed') continue;
            item.Status = 'Closed';
            updates.add(item);
        }
        update updates;
        result.closedIds.addAll(new Map<Id, Case>(updates).keySet());
        return result;
    }
}
```

Production code must also enforce object and field access according to the service contract. The example emphasizes shape rather than a complete authorization policy.

## Results and errors

Choose atomic or partial success deliberately. Plain DML statements are appropriate when the whole use case must succeed or roll back. Database methods with `allOrNone=false` allow per-record results, but callers must reconcile successes and failures. A result type is clearer than returning a Boolean that discards reasons.

Translate low-level errors only when you can preserve actionable detail without exposing sensitive internals. UI adapters may convert a domain error to a user message; logs can retain a correlation identifier.

> **Common mistake:** Catching `Exception`, returning `false`, and allowing the transaction to continue. The caller loses the failed record, cause, and rollback expectation.

## Keep boundaries honest

Selectors own reusable query shapes. Policy objects calculate decisions without DML. Services orchestrate effects. This separation makes reasoning easier, but do not force trivial logic through five layers. Start with a cohesive service and extract when a dependency or behavior truly varies.

An `@AuraEnabled` or `@InvocableMethod` adapter should validate transport input and call the service. It should not become a second business implementation. Invocable methods have specific signature constraints, so map their request and response types at the boundary.

> **Field note:** Document whether a service expects caller-enforced authorization or enforces it internally. Ambiguity at this boundary produces security bugs.

## Summary

Service methods represent business actions, accept bulk inputs, own a clear transaction policy, and return useful outcomes. Keep transport details at adapters and make authorization and partial-success decisions explicit.

## References

- [Service Layer Pattern](https://developer.salesforce.com/docs/atlas.en-us.apex_patterns_dsl.meta/apex_patterns_dsl/apex_patterns_dsl_service_layer.htm)
- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_intro.htm)
