---
id: admin-13-04
slug: scheduled-and-asynchronous-flow
title: Scheduled and Asynchronous Flow
summary: Move noninteractive work out of the transaction and design time-based processing for scale and retry.
module: flow-automation
moduleTitle: Flow, Approvals, and Declarative Automation — Patterns, Errors, Limits, and Testing
track: administrator
level: advanced
order: 4
objectives: [Choose an asynchronous pattern, Design selective schedules, Plan retry and observability]
prerequisites: [admin-13-02]
tags: [scheduled-flow, asynchronous, scale]
certifications: [Platform Administrator, Platform App Builder]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Schedule-Triggered Flow
    url: https://help.salesforce.com/s/articleView?id=sf.flow_concepts_trigger_schedule.htm&type=5
  - title: Asynchronous Paths
    url: https://help.salesforce.com/s/articleView?id=sf.flow_concepts_trigger_after_save.htm&type=5
---

# Scheduled and Asynchronous Flow

Move work asynchronous when the user need not wait, when a callout or heavy action belongs outside the main save, or when eventual consistency is acceptable. Schedule-triggered Flow queries records on a cadence; scheduled paths run relative to a record event; asynchronous paths run after the original transaction.

Define eligibility with a selective query and a durable processed state. A nightly flow that scans the entire object and repeatedly evaluates completed records wastes limits and obscures failures.

> **Common mistake:** Treating asynchronous execution as unlimited. It has capacity, transaction, retry, and ordering constraints.

Design idempotency. Store a business key, processed timestamp, or status so retries do not duplicate emails, tasks, or child records. State the required ordering if other automation can change the same record. For time-zone-sensitive requirements, specify which time zone and business calendar govern execution.

Monitor pending work, age, failures, partial completion, and capacity. Provide a replay procedure that selects the exact failed population. For complex orchestration, high volume, or strict ordering, collaborate with developers on a more appropriate platform pattern.

## Field practice

Design a nightly renewal reminder with an indexed eligibility window, `Reminder_Sent_On__c` state, and a stable recipient key. Query only records due in the next interval and exclude completed work. Run the job twice against the same population and confirm the second execution sends nothing. Inject one retryable delivery failure and one permanent invalid-address result, then verify they enter different operational queues. Record run counts, duration, backlog age, and the exact replay filter.

## Summary

Asynchronous Flow trades immediate response for decoupling. Select work narrowly, make it repeatable, and operate it through explicit state, monitoring, and replay.

## References

- https://help.salesforce.com/s/articleView?id=sf.flow_concepts_trigger_schedule.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.flow_concepts_trigger_after_save.htm&type=5
