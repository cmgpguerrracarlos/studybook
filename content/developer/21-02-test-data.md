---
id: dev21-02
slug: test-data-builders-and-factories
title: Test Data Builders and Factories
summary: Produce minimal, expressive Salesforce record graphs without coupling tests to shared mutable state.
module: testing-and-debugging
moduleTitle: Testing, Test Data, Mocking, Debugging, Logs, and Code Quality
track: developer
level: intermediate
order: 2
objectives: [Create reusable test factories, Use testSetup safely, Keep scenario differences visible]
prerequisites: [dev21-01]
tags: [test-data, factories, testsetup, apex-tests]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Test Data in Apex
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_data_access.htm
---

# Test Data Builders and Factories

Test data should be minimal enough to understand and realistic enough to activate the same rules as production. Factories remove required-field noise while builders keep scenario differences visible.

```apex
@IsTest
public class TestDataFactory {
    public static Account account(String name) {
        return new Account(Name = name, Industry = 'Technology');
    }

    public static Case supportCase(Id accountId, String status) {
        return new Case(AccountId = accountId, Subject = 'Test case', Status = status, Origin = 'Web');
    }
}
```

Callers should override fields that matter to the scenario before insert. A factory that silently creates ten unrelated objects makes tests slow and obscure.

## Shared setup

`@TestSetup` creates baseline data once per test class; each test receives an isolated copy. Query records inside each test instead of retaining static sObject references. Use shared setup for genuinely common context, not scenario-specific outcomes.

> **Common mistake:** Generating random values everywhere. Random tests are hard to reproduce. Prefer deterministic unique strings derived from the scenario.

Bulk factories should insert collections, not loop over single-record factory methods that each perform DML. For special objects with setup constraints, centralize creation and explain why it is necessary.

> **Field note:** A test builder is part of the codebase's domain language. `anEscalatedCase()` is more readable than twelve field assignments copied into every test.

## Summary

Use small deterministic factories, bulk inserts, and carefully scoped `@TestSetup`. Keep the fields that define each scenario obvious at the test call site.

## References

- [Isolation of Test Data](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_data_access.htm)
