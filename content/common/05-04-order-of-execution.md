---
id: common05-04
slug: order-of-execution
title: Order of Execution
summary: Reason about composed validation, Flow, Apex, assignment, and save behavior.
module: security-automation-limits
moduleTitle: Security Layers, Automation Choices, and Shared Platform Limits
track: common
level: advanced
order: 4
objectives: [Explain composed execution, Detect re-entry, Test cross-automation behavior]
prerequisites: [common05-03]
tags: [order-of-execution, flow, triggers, transactions]
certifications: [Platform Administrator, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Order of Execution
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm
---

# Order of Execution

One save can invoke system validation, before-save automation, Apex triggers, validation rules, after-save automation, assignment, rollups, and commit-time work. Exact ordering is release-sensitive; use current documentation.

Design automation to be idempotent and detect meaningful field changes. Avoid multiple owners for one field. Test the complete transaction with Flow, Apex, validation, and managed packages enabled.

> **Common mistake:** A static “run once” flag can suppress legitimate later batches while failing to solve the underlying repeated state transition.

Async work begins a new transaction and must requery current state. External effects cannot be rolled back like database DML.

> **Field note:** Draw transaction boundaries and state transitions instead of memorizing a numbered list alone.

## Scenario: an Opportunity closes

A user changes Stage to Closed Won. Before-save Flow derives an internal classification. Before-trigger Apex validates a complex contract invariant. Validation rules evaluate the resulting state. After-save automation creates a fulfillment request and updates the Account. That Account update can invoke its own automation, and roll-up or workflow-related behavior can cause further evaluation.

The design should not depend on two layers racing to set the same field. Assign the Opportunity classification to one owner and make every later automation consume it. Detect the stage transition by comparing prior and current values so an unrelated later edit does not create a second fulfillment request. Give the request a unique business key so re-entry or async retry remains idempotent.

Transaction boundaries matter. Synchronous record changes normally roll back together after an unhandled failure. A queued integration runs later with separate limits and a potentially changed database state, so it receives stable IDs, requeries, and checks whether work is still valid. If a remote request succeeds and the local transaction later fails, database rollback cannot reverse that remote side effect; sequence external work deliberately.

For troubleshooting, capture the entry channel, old and new state, automation owners, generated records, and async job identifiers. A regression test should execute the public save behavior with all relevant automation deployed, rather than testing an isolated helper and assuming the composed transaction is equivalent.

## Summary

Order of execution makes automation a composed system. Use idempotence, clear ownership, change detection, and integrated tests.

## References

- [Order of Execution](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm)
