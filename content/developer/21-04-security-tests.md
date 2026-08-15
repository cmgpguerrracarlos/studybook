---
id: dev21-04
slug: testing-security-and-sharing
title: Testing Security and Sharing
summary: Verify that minimally privileged users can perform allowed actions and cannot observe protected data.
module: testing-and-debugging
moduleTitle: Testing, Test Data, Mocking, Debugging, Logs, and Code Quality
track: developer
level: advanced
order: 4
objectives: [Create minimal test users, Use runAs for record context, Assert denial and data exclusion]
prerequisites: [dev18-06, dev21-02]
tags: [security-testing, sharing, permissions, runas]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Using runAs in Test Methods
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm
---

# Testing Security and Sharing

Administrator tests prove little about least-privilege behavior. Security tests need a user whose profile, permission sets, ownership, and sharing model represent the intended persona.

```apex
System.runAs(agentUser) {
    Test.startTest();
    List<Case> visible = CaseSummaryController.loadOpenCases();
    Test.stopTest();
    Assert.areEqual(1, visible.size(), 'Agent should see only the shared case.');
    Assert.areEqual(sharedCase.Id, visible[0].Id);
}
```

`System.runAs` establishes record-sharing context and helps with mixed-DML setup patterns, but it does not magically prove every CRUD/FLS check. Invoke the actual user-mode or explicit enforcement code and assert its documented response.

## Positive and negative evidence

Verify permitted users can complete the action. Verify another user cannot query, mutate, or infer protected records. For field security, assert the field is stripped or the operation fails according to the chosen contract. Do not reveal protected record counts in errors.

> **Common mistake:** Expecting a particular exception type without asserting that no data changed. A failing response can still follow an unintended partial write.

Tests should create ownership and sharing relationships explicitly. Avoid org defaults that differ between environments. Permission-set assignment in test setup can represent the deployable access model.

> **Field note:** Security regression tests are most valuable at public entry points: Aura-enabled methods, REST resources, invocable actions, and privileged async submission.

## Summary

Test security with real personas and entry points. Assert allowed behavior, denied behavior, excluded data, and unchanged state after rejection.

## References

- [Using runAs](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_runas.htm)
