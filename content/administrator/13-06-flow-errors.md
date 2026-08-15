---
id: admin-13-06
slug: flow-errors-observability-and-limits
title: Flow Errors, Observability, and Limits
summary: Make automation failures diagnosable through fault paths, context, logs, alerts, and limit-aware design.
module: flow-automation
moduleTitle: Flow, Approvals, and Declarative Automation — Patterns, Errors, Limits, and Testing
track: administrator
level: advanced
order: 6
objectives: [Design fault handling, Diagnose Flow failures, Recognize limit symptoms]
prerequisites: [admin-13-04]
tags: [flow-errors, monitoring, governor-limits]
certifications: [Platform Administrator, Platform App Builder]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Troubleshoot Flows
    url: https://help.salesforce.com/s/articleView?id=sf.flow_troubleshoot.htm&type=5
  - title: Flow Limits
    url: https://help.salesforce.com/s/articleView?id=sf.flow_considerations_limit.htm&type=5
---

# Flow Errors, Observability, and Limits

Flow failures need context: flow/version, interview, user, record, element, operation, error, timestamp, and correlation with other automation. A generic user message should be safe and actionable; administrator telemetry can contain deeper technical detail under appropriate access.

Connect fault paths from DML, actions, and subflows where recovery is possible. Decide whether to block the transaction, log an error record, notify an owner, or queue retry. Do not catch an error and report success when the business outcome failed.

> **Field note:** Error emails are signals, not an operating model. Route them to an owned queue, deduplicate noise, and track resolution.

Limits appear as excessive queries, DML, CPU, element execution, interviews, or asynchronous capacity. Bulk tests reveal patterns that single-record debug sessions miss. Move Get/Update operations outside loops and narrow entry criteria.

Use Flow debug and debug logs carefully with representative permissions. Version changes matter: capture which active version failed. Keep a runbook for disabling or rolling back a harmful version without losing evidence.

## Field practice

Create a controlled failure by making a related record violate a validation rule during an after-save Flow. Capture flow API name, active version, interview, triggering record, user, failing element, and platform message. Verify the user receives safe corrective guidance while the support queue receives correlation details. Fix the data and replay only the failed business operation. Then submit a bulk batch with one bad record to confirm the chosen all-or-none or partial-success contract matches requirements.

## Summary

Observable Flow makes failures attributable and recoverable. Fault paths, bulk tests, version evidence, owned alerts, and explicit retry distinguish resilient automation from hidden risk.

## References

- https://help.salesforce.com/s/articleView?id=sf.flow_troubleshoot.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.flow_considerations_limit.htm&type=5
