---
id: dev21-07
slug: salesforce-testing-strategy
title: A Layered Salesforce Testing Strategy
summary: Balance pure unit tests, database tests, integration contracts, UI journeys, and production observation.
module: testing-and-debugging
moduleTitle: Testing, Test Data, Mocking, Debugging, Logs, and Code Quality
track: developer
level: advanced
order: 7
objectives: [Map risks to test layers, Define release evidence, Reduce brittle end-to-end dependence]
prerequisites: [dev21-03, dev21-04, dev21-06]
tags: [testing-strategy, integration-testing, ui-testing, release]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Apex Testing Best Practices
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_best_practices.htm
---

# A Layered Salesforce Testing Strategy

No single test layer covers a Salesforce application. Use fast, focused tests for policy and broader tests for boundaries where metadata, security, automation, and external systems interact.

## Layers by risk

Pure Apex tests verify calculations and DTO mapping. Database-backed Apex tests verify selectors, DML, triggers, and sharing. JavaScript component tests verify Lightning Web Component rendering and events. Contract tests verify serialized API shapes. A small number of browser journeys verify critical user paths in a representative org.

End-to-end tests are valuable but slow and sensitive to data, timing, and UI changes. Do not use them to prove every validation branch already covered in Apex.

> **Common mistake:** Building a pyramid of coverage percentages instead of a map from business risks to evidence.

## Release evidence

For each capability, record required automated suites, target org validation, security persona checks, integration sandbox checks, and any exploratory scenarios. Test the merged release artifact, not only feature branches.

Production observation completes the strategy. Monitor async failures, integration rejection rate, key transaction latency, and access-related errors. A deployment can pass tests and still meet an unseen data shape.

## Maintainability

Keep tests deterministic, own their data, and expose clear failure messages. Quarantine only with an owner and deadline; a permanently ignored flaky test is no test. Track suite duration and move redundant setup to appropriate factories rather than weakening assertions.

> **Field note:** When a defect escapes, ask which layer could have caught it most cheaply and add evidence there.

## Summary

Layer tests according to risk and feedback speed. Combine focused code tests, boundary validation, critical journeys, and production signals into one release argument.

## References

- [Apex Testing Best Practices](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_best_practices.htm)
