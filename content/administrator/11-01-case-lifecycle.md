---
id: admin-11-01
slug: case-management-lifecycle
title: Case Management Lifecycle
summary: Model intake, ownership, status, priority, resolution, and closure for service work.
module: service-cloud
moduleTitle: Service Cloud — Cases, Queues, Assignment, Escalation, Knowledge, and Entitlements
track: administrator
level: beginner
order: 1
objectives: [Define a case lifecycle, Establish ownership and status semantics, Measure service flow]
prerequisites: []
tags: [service-cloud, cases, lifecycle]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Cases
    url: https://help.salesforce.com/s/articleView?id=sf.cases.htm&type=5
  - title: Service Cloud Basics
    url: https://trailhead.salesforce.com/content/learn/modules/service-cloud-platform-quick-look
---

# Case Management Lifecycle

A Case represents a request or issue requiring accountable resolution. Define entry channels, statuses, priority rules, ownership, response targets, resolution codes, reopen behavior, and closure requirements. Status should describe work state, while owner identifies responsibility.

Separate customer impact from urgency. A high-priority label needs consistent criteria; otherwise every requester escalates. Use record types and support processes only for materially different lifecycles.

> **Common mistake:** Closing cases to improve metrics while follow-up work continues elsewhere. Closure must have a business definition and required resolution evidence.

Design for parent-child cases where a major incident causes many requests, but establish who updates children and how customers receive consistent communication. Link Cases to Accounts, Contacts, Assets, or Entitlements when these relationships improve context and access.

Measure first response, resolution duration, age by status, reopen rate, backlog, transfers, and breached milestones. Time metrics need business-hours semantics and clear paused-status rules. Validate email, web, API, manual, and integration intake paths.

## Field practice

Workshop ten historical Cases and assign each an expected intake channel, status sequence, owner, priority rationale, response event, resolution code, and closure evidence. Use the disagreements to sharpen definitions rather than add more statuses. Reopen two resolved examples and decide whether timers, ownership, and customer communication restart. Finally, build a report of Cases aging in each active status; any status with no accountable next action is a process smell that should be redesigned before automation.

## Summary

Case management succeeds when states, ownership, priority, closure, and timing are explicit. Configure the object after the service contract is understood.

## References

- https://help.salesforce.com/s/articleView?id=sf.cases.htm&type=5
- https://trailhead.salesforce.com/content/learn/modules/service-cloud-platform-quick-look
