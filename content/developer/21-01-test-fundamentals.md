---
id: dev21-01
slug: apex-test-fundamentals
title: Apex Test Fundamentals
summary: Write isolated tests that prove behavior through setup, action, and meaningful assertions.
module: testing-and-debugging
moduleTitle: Testing, Test Data, Mocking, Debugging, Logs, and Code Quality
track: developer
level: beginner
order: 1
objectives: [Structure Apex tests, Explain test isolation, Prefer behavior assertions over coverage]
prerequisites: [dev18-03]
tags: [apex-tests, assertions, coverage, isolation]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Testing Apex
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing.htm
---

# Apex Test Fundamentals

Apex tests run in an isolated data context by default and are required for production deployment. Their purpose is confidence in behavior; code coverage is only evidence that lines executed.

```apex
@IsTest
private class CasePriorityPolicyTest {
    @IsTest static void hotCustomerReceivesHighPriority() {
        Account customer = new Account(Name = 'Example', Rating = 'Hot');
        insert customer;
        Case item = new Case(Subject = 'Outage', Status = 'New', Origin = 'Web', AccountId = customer.Id);
        insert item;

        Case saved = [SELECT Priority FROM Case WHERE Id = :item.Id];
        Assert.areEqual('High', saved.Priority, 'Hot customer cases should be prioritized.');
    }
}
```

Arrange the necessary state, act through the public behavior, then assert observable outcomes. Query the saved record when automation may alter it.

## Isolation

Avoid `SeeAllData=true`; tests otherwise depend on mutable org records and fail across environments. Setup metadata and certain platform records have documented visibility rules. Create business records in the test and use factories for readability.

> **Common mistake:** Asserting only that no exception occurred. A method can silently do nothing and still pass.

Test positive, negative, boundary, bulk, and authorization cases. One test should communicate one main scenario, though it may require several assertions to prove that scenario fully.

`Test.startTest()` resets relevant limits for the action and `Test.stopTest()` completes queued asynchronous work according to test semantics. Use the pair around the behavior, not the entire setup.

> **Field note:** A good assertion message explains the business expectation, making a CI failure useful without opening the test first.

## Summary

Tests create their own data, invoke public behavior, and assert durable outcomes. Design scenarios for confidence, then let coverage reflect that design.

## References

- [Testing Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing.htm)
