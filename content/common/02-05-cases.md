---
id: common02-05
slug: cases-and-service-process
title: Cases and the Service Process
summary: Route, prioritize, resolve, and measure customer issues using Cases and service automation.
module: crm-and-business-processes
moduleTitle: CRM Concepts, Standard Objects, and Business Processes
track: common
level: intermediate
order: 5
objectives: [Explain Case lifecycle, Separate routing priority and entitlement, Design measurable resolution states]
prerequisites: [common02-02]
tags: [cases, service-cloud, queues, entitlements]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Service Cloud Basics
    url: https://trailhead.salesforce.com/content/learn/modules/service-cloud-platform-quick-look
---

# Cases and the Service Process

A Case records a customer question, problem, or request. Origin, type, priority, status, owner, contact, account, product, and entitlement context support routing and resolution.

## Intake and routing

Cases may arrive through agents, email, web, messaging, or integrations. Normalize channels into a consistent minimum record, preserve source identifiers for idempotency, and protect sensitive message content.

Assignment rules and queues direct work. Priority expresses business urgency; entitlement and milestones express service commitments. Keep these concepts separate so a high-priority request does not silently receive a contract it lacks.

> **Common mistake:** Using Case Status for queue, cause, and resolution simultaneously. One field then cannot answer any question consistently.

## Resolution

Statuses should distinguish waiting on the organization, waiting on the customer, resolved, and closed when those distinctions drive work. Require a resolution code and useful summary at the point of closure. Knowledge articles can standardize answers, while agents still need room for case-specific context.

Escalation can change owner, priority, milestone response, or management visibility. Design it as a state transition with clear evidence and de-escalation rules. Test for repeated automation and bulk intake.

Service metrics include first response, resolution duration, reopen rate, backlog age, transfers, and customer feedback. Interpret them together; optimizing average handle time alone can damage resolution quality.

> **Field note:** Measure time in customer-waiting and internal-working states separately when operational decisions depend on them.

## Summary

Cases coordinate service intake, routing, commitment, work, and resolution. Use distinct state concepts, idempotent channels, clear escalation, and balanced outcome metrics.

## References

- [Service Cloud Platform](https://trailhead.salesforce.com/content/learn/modules/service-cloud-platform-quick-look)
