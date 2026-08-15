---
id: admin-11-06
slug: entitlements-and-milestones
title: Entitlements and Milestones
summary: Represent customer support rights and track time-based service commitments with entitlement processes.
module: service-cloud
moduleTitle: Service Cloud — Cases, Queues, Assignment, Escalation, Knowledge, and Entitlements
track: administrator
level: advanced
order: 6
objectives: [Model support entitlement, Configure milestone timing, Test pause and violation behavior]
prerequisites: [admin-11-04]
tags: [entitlements, milestones, service-contracts]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Entitlement Management
    url: https://help.salesforce.com/s/articleView?id=sf.entitlements_overview.htm&type=5
  - title: Milestones
    url: https://help.salesforce.com/s/articleView?id=sf.entitlements_milestones.htm&type=5
---

# Entitlements and Milestones

An Entitlement describes a customer's support eligibility, often linked to an Account, Contact, Asset, or Service Contract. An entitlement process defines milestone behavior such as first response or resolution.

Start from contract language. Define eligibility, start/end dates, covered products, service hours, response/resolution commitments, and exclusions. Decide how Cases receive the correct Entitlement and what happens when none matches.

Milestones use time triggers, criteria, business hours, completion conditions, warning actions, and violation actions. Model pause behavior explicitly; a status such as “Waiting for Customer” should pause only when the service agreement says it does.

> **Common mistake:** Using a milestone timer without reliable status transitions. Automation cannot measure a process the team does not follow consistently.

Test Cases opened near holidays, changed priority, transferred ownership, reopened after completion, moved between entitlements, or closed exactly at a boundary. Ensure warnings reach an accountable team and surface in dashboards.

Audit changes to entitlement terms and keep historical reporting interpretable. Do not silently edit an active service agreement to fix one Case; correct the assignment or create a governed exception.

## Field practice

Model a premium support Case opened Friday near closing time with a first-response milestone, a customer-wait pause, and a regional holiday. Calculate expected target timestamps before configuring them. Attach the correct Entitlement by Account and covered Asset, move the Case through paused and resumed states, then deliberately breach it. Verify warning, violation, completion, and supervisor visibility. Repeat with an expired Entitlement to confirm the system follows the documented ineligible-customer path instead of silently applying premium service.

## Summary

Entitlements connect contractual rights to service work. Accurate matching, business-time rules, clear pause semantics, and operational response make milestones meaningful.

## References

- https://help.salesforce.com/s/articleView?id=sf.entitlements_overview.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.entitlements_milestones.htm&type=5
