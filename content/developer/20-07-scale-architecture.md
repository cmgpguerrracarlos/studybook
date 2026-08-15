---
id: dev20-07
slug: scale-architecture-decision-guide
title: Scale Architecture Decision Guide
summary: Choose synchronous, queueable, batch, scheduled, event, or external processing from workload semantics.
module: scale-and-async
moduleTitle: Governor Limits, Bulkification, Asynchronous Apex, and Large-Data Patterns
track: developer
level: advanced
order: 7
objectives: [Classify workloads by latency and volume, Choose a transaction boundary, Define operational evidence]
prerequisites: [dev20-03, dev20-04, dev20-06]
tags: [architecture, scalability, async-apex, decision-guide]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Asynchronous Processing
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_async_overview.htm
---

# Scale Architecture Decision Guide

Choose processing architecture from business semantics, not from the limit currently failing.

## Decision dimensions

Use synchronous Apex when the user needs an immediate, atomic answer and the bounded workload fits. Use Queueable Apex for durable near-term work, callouts, or a small staged workflow. Use Batch Apex for independently processable large datasets. Use Scheduled Apex to initiate work at a time, not to implement the work itself. Use platform events or change events for decoupled reactions. Use Bulk API or an external worker when data movement and orchestration belong outside one org transaction.

Ask:

- What latency does the user expect?
- Must all records succeed atomically?
- Can work be retried without duplication?
- How is ordering defined?
- What volume and data skew occur at peak?
- Who sees failures and restarts them?

> **Common mistake:** Selecting Batch Apex whenever the row count is large, even when records must be processed immediately or in a strict cross-record order.

## Define an envelope

For each component, document maximum input, query and DML shape, callout count, expected duration, and failure boundary. Load test near that envelope using representative relationships. If the envelope is exceeded, reject, defer, or partition work deliberately.

Async designs need a durable status model such as accepted, processing, succeeded, retryable failure, and terminal failure. Store correlation identifiers and sanitized error categories. Operational dashboards should measure age and failure rate, not only count completed jobs.

> **Field note:** The correct architecture makes overload visible and recoverable. Quietly dropping or duplicating work is worse than delayed work.

## Summary

Match synchronous and asynchronous tools to latency, atomicity, ordering, volume, and operational ownership. Define resource envelopes and durable outcomes before scaling production load.

## References

- [Asynchronous Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_async_overview.htm)
