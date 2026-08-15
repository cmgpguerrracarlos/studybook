---
id: common02-01
slug: crm-foundations
title: CRM Foundations
summary: Connect customer relationships, lifecycle stages, activities, and outcomes to Salesforce records.
module: crm-and-business-processes
moduleTitle: CRM Concepts, Standard Objects, and Business Processes
track: common
level: beginner
order: 1
objectives: [Explain CRM as a business discipline, Identify customer lifecycle records, Separate process outcome from software feature]
prerequisites: [common01-01]
tags: [crm, customer-lifecycle, process, data]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce CRM
    url: https://www.salesforce.com/crm/what-is-crm/
---

# CRM Foundations

Customer relationship management is the discipline of coordinating information and interactions across marketing, sales, service, and ongoing success. Salesforce provides a shared record system, but a CRM succeeds only when process, ownership, data, and incentives align.

## From interactions to outcomes

A customer lifecycle may begin with a campaign response or Lead, proceed through qualification and an Opportunity, create Account and Contact relationships, then continue through Cases and renewals. Activities capture calls, tasks, meetings, and email context.

The platform model should answer operational questions: Who owns the next action? What is the current stage? Which evidence is required to advance? What outcome was achieved? A field without a decision or reporting purpose creates collection burden.

> **Common mistake:** Reproducing every spreadsheet column before agreeing on a business process. The result stores history without guiding work.

## Shared vocabulary

Define customer, prospect, qualified lead, pipeline, closed sale, service request, and active relationship in business terms. Map those terms to objects and statuses. Different departments may use the same word differently; Salesforce labels cannot resolve that disagreement automatically.

Data quality depends on workflow design. Make essential fields required at the stage where they become knowable, provide useful defaults, deduplicate shared identities, and measure completeness. Avoid forcing guesses early merely to satisfy validation.

## Measure the process

Reports and dashboards should connect activity to outcomes while respecting access. Track conversion, stage duration, forecast quality, case resolution, backlog, and customer health only when teams understand definitions and can act on them.

> **Field note:** Start CRM design with decisions people need to make, then identify the minimum trustworthy data supporting those decisions.

## Summary

CRM coordinates customer information, responsibility, interaction, and outcomes. Salesforce implements the model, while shared definitions, stage evidence, ownership, and actionable measurement make it useful.

## References

- [What Is CRM?](https://www.salesforce.com/crm/what-is-crm/)
