---
id: common05-05
slug: shared-platform-limits
title: Shared Platform Limits
summary: Treat transaction, storage, API, async, and configuration limits as capacity contracts.
module: security-automation-limits
moduleTitle: Security Layers, Automation Choices, and Shared Platform Limits
track: common
level: intermediate
order: 5
objectives: [Classify platform limits, Model shared consumption, Plan capacity monitoring]
prerequisites: [common01-02, common05-03]
tags: [limits, capacity, performance, governance]
certifications: [Platform Administrator, Platform Developer I]
contentType: release-specific
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Limits
    url: https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_overview.htm
---

# Shared Platform Limits

Limits govern transaction resources, API requests, storage, async capacity, metadata, and feature usage. Values vary by edition, license, context, and release; verify the current official table.

Model peak load and distribution. A data import can invoke Flow, Apex, sharing, rollups, and integrations, consuming several limits together. Monitor trends before exhaustion.

> **Common mistake:** Buying more capacity before fixing per-record queries or uncontrolled retries. Entitlement cannot repair an inefficient transaction.

Define an operating envelope, graceful rejection or deferral, alert thresholds, and owner. Test production-shaped volume and relationship skew.

> **Field note:** Capacity is shared across teams and packages; coordinate major jobs and releases.

## Scenario: a nightly data synchronization

An external system plans to update 500,000 customer records overnight. API request entitlement is only one constraint. Each batch may invoke validation, record-triggered Flow, Apex triggers, duplicate rules, sharing recalculation, and outbound events. Parent concentration can introduce locks even when average record volume looks safe.

Compare three approaches. Per-record REST calls are easy to implement but create network overhead and consume requests rapidly. Bulk API is designed for high-volume asynchronous data work and provides job outcomes, but the integration must reconcile partial failures. An Apex batch started inside Salesforce can process large internal datasets, but it consumes async capacity and is not automatically the right boundary for externally owned data movement.

Create a capacity model with peak records, batch size, API calls, expected automation work, async jobs, storage growth, and completion window. Load test with representative parent-child distribution. If downstream behavior cannot safely process the import rate, stage or throttle it rather than allowing hidden failure.

Monitor remaining entitlement where supported, job age, rejection rate, lock failures, CPU-heavy transactions, and storage trend. Alerts require an owner and an action: reduce frequency, pause a noncritical job, repair data skew, or request capacity through the proper channel. Do not embed exact limit values in long-lived design documents without the release and edition context because official values and entitlements can change.

## Summary

Platform limits are shared capacity contracts. Verify current values, model composed consumption, optimize algorithms, and operate with margin.

## References

- [Salesforce Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_overview.htm)
