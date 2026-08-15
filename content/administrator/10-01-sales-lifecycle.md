---
id: admin-10-01
slug: sales-cloud-lifecycle
title: Sales Cloud Lifecycle
summary: Map prospecting through account growth onto Salesforce's core sales objects.
module: sales-cloud
moduleTitle: Sales Cloud — Leads, Accounts, Contacts, Opportunities, Campaigns, and Forecasting
track: administrator
level: beginner
order: 1
objectives: [Explain the sales object model, Map lifecycle transitions, Define ownership and data quality]
prerequisites: []
tags: [sales-cloud, crm, lifecycle]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Sales Cloud Basics
    url: https://trailhead.salesforce.com/content/learn/modules/lex_salesforce_basics
  - title: Sales Objects
    url: https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_erd_majors.htm
---

# Sales Cloud Lifecycle

Sales Cloud connects market interest to durable customer relationships and revenue work. Leads represent unqualified people or organizations when the business uses a lead process. Conversion can create or match an Account and Contact and optionally create an Opportunity. Opportunities track potential revenue; Products, Price Books, and Opportunity Products describe what may be sold. Campaigns organize marketing initiatives and member responses.

## Model the process

Define entry criteria, ownership, required data, stage or status definitions, exit criteria, and handoffs. A stage should represent a business milestone, not salesperson optimism. Establish who creates records, how duplicates are prevented, when leads are converted, and what happens to disqualified prospects.

> **Common mistake:** Requiring every conceivable field at creation. Capture only what the current decision needs, then progressively enrich the record.

Use queues and assignment rules for incoming work where supported, and monitor unowned or aging records. Align record types and processes only where sales motions truly differ. Decide whether individuals are represented by business accounts plus contacts or Person Accounts based on org requirements and feature implications.

Operational metrics should reveal flow: lead response time, conversion, stage aging, pipeline coverage, win rate, and stale opportunities. Metrics need consistent definitions and trusted timestamps.

## Summary

A reliable sales implementation starts with lifecycle definitions, ownership, data quality, and measurable transitions across standard objects.

## References

- https://trailhead.salesforce.com/content/learn/modules/lex_salesforce_basics
- https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_erd_majors.htm
