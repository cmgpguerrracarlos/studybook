---
id: dev21-05
slug: debug-logs-and-failure-analysis
title: Debug Logs and Failure Analysis
summary: Investigate Salesforce transactions with scoped traces, correlation IDs, and a hypothesis-driven method.
module: testing-and-debugging
moduleTitle: Testing, Test Data, Mocking, Debugging, Logs, and Code Quality
track: developer
level: intermediate
order: 5
objectives: [Capture useful debug logs, Read execution and limit evidence, Avoid leaking sensitive data]
prerequisites: [dev20-01]
tags: [debug-logs, troubleshooting, observability, limits]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Apex Debugging
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_debugging.htm
---

# Debug Logs and Failure Analysis

Debug logs record events from a traced transaction. They are finite, noisy, and potentially sensitive. Capture the smallest useful window and trace subject, then remove or expire traces when investigation ends.

## A disciplined investigation

Start with user, timestamp, entry point, record IDs safe to share, and expected versus actual behavior. Form a hypothesis. Set trace levels that expose the relevant Apex, database, workflow, or validation events without maximizing every category.

Read from the failure backward: exception, DML or callout, preceding queries, automation entry, and limit usage. Compare a successful transaction with a failing one when possible.

```apex
System.debug(LoggingLevel.INFO, 'case-sync correlation=' + correlationId + ' count=' + caseIds.size());
```

Structured, sparse messages are more useful than dumping whole sObjects.

> **Common mistake:** Logging request bodies, tokens, email content, or customer records. Debug access can widen exposure, and truncation may still leave secrets.

## Limits and async boundaries

A queueable, batch scope, platform event subscriber, and initiating transaction have separate logs. Propagate a non-secret correlation ID. Inspect job status and the log from the transaction that actually failed.

Logs are diagnostic evidence, not long-term monitoring. Persist sanitized business outcomes and metrics where operators can see them.

> **Field note:** After finding the cause, add a regression test and remove temporary verbose logging. A fix without durable evidence invites recurrence.

## Summary

Debug with a hypothesis, narrow traces, and correlation across transactions. Protect data, distinguish logs from monitoring, and convert every confirmed defect into a test.

## References

- [Debugging Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_debugging.htm)
