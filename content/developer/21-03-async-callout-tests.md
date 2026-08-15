---
id: dev21-03
slug: testing-async-apex-and-callouts
title: Testing Async Apex and Callouts
summary: Execute asynchronous boundaries in tests and replace remote HTTP dependencies with controlled mocks.
module: testing-and-debugging
moduleTitle: Testing, Test Data, Mocking, Debugging, Logs, and Code Quality
track: developer
level: intermediate
order: 3
objectives: [Test queued work, Implement HTTP mocks, Assert remote request contracts]
prerequisites: [dev20-03, dev21-01]
tags: [apex-tests, queueable, callouts, mocks]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Testing HTTP Callouts
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_restful_http_testing.htm
---

# Testing Async Apex and Callouts

Tests must control boundaries that do not execute like ordinary synchronous code. `Test.startTest()` and `Test.stopTest()` cause supported queued work to run in the test context.

```apex
@IsTest static void queueableSynchronizesIncident() {
    Case item = TestDataFactory.supportCase(null, 'New');
    insert item;
    Test.setMock(HttpCalloutMock.class, new IncidentSuccessMock());

    Test.startTest();
    System.enqueueJob(new IncidentSyncJob(new Set<Id>{ item.Id }));
    Test.stopTest();

    Case saved = [SELECT Sync_Status__c FROM Case WHERE Id = :item.Id];
    Assert.areEqual('Sent', saved.Sync_Status__c);
}
```

An `HttpCalloutMock` returns a controlled `HttpResponse`. A stronger mock also validates method, endpoint pattern, headers, and parsed body, failing when the request contract changes unexpectedly.

## Test failure classes

Cover success, timeout-like exception, server error, invalid JSON, and a semantically rejected response. Assert retry state and user-visible outcome, not private implementation calls.

> **Common mistake:** A mock that returns 200 for every request. It can let incorrect endpoints, authentication headers, and payloads pass.

For chained async work, remember test execution semantics may not reproduce an unlimited production chain. Test each job's behavior and the handoff contract separately, with at least one end-to-end supported path.

> **Field note:** Keep remote DTO serialization tests separate from transport tests so a payload failure points to one concern.

## Summary

Execute async work inside the test boundary, replace callouts with contract-checking mocks, and cover retryable and terminal failures as first-class behaviors.

## References

- [Testing HTTP Callouts](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_restful_http_testing.htm)
