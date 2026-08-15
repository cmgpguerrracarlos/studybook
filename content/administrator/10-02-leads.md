---
id: admin-10-02
slug: lead-management-and-conversion
title: Lead Management and Conversion
summary: Configure capture, assignment, qualification, conversion, and duplicate control for leads.
module: sales-cloud
moduleTitle: Sales Cloud — Leads, Accounts, Contacts, Opportunities, Campaigns, and Forecasting
track: administrator
level: intermediate
order: 2
objectives: [Design lead assignment, Define conversion rules, Preserve attribution and quality]
prerequisites: [admin-10-01]
tags: [leads, conversion, assignment-rules]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Leads
    url: https://help.salesforce.com/s/articleView?id=sf.leads.htm&type=5
  - title: Lead Conversion
    url: https://help.salesforce.com/s/articleView?id=sf.leads_convert.htm&type=5
---

# Lead Management and Conversion

Lead management works when the team agrees what a lead means. Define statuses with entry and exit criteria, a response service level, disqualification reasons, and conversion readiness. Avoid using status as an informal personal checklist.

Lead assignment rules route eligible records using ordered criteria. Put specific rules before general fallbacks, define a default owner or queue, and test web/API/import pathways because assignment-rule invocation differs by channel. Auto-response rules acknowledge receipt but should not promise an unachievable service level.

At conversion, map custom lead fields to compatible Account, Contact, and Opportunity fields. Decide when to match existing records and whether an Opportunity is always appropriate. Conversion is a business transition, not merely data movement.

> **Field note:** Test duplicate rules during conversion. A rule that blocks conversion without a clear recovery path can strand qualified work.

Preserve source and campaign attribution using governed fields and Campaign Members. Monitor leads without activity, repeated reassignment, slow first response, conversion errors, and disqualification patterns. Use validation carefully so integrations and conversion can supply required values at the correct time.

## Field practice

Create a routing test table with one row per assignment-rule branch: geography, product interest, employee range, expected queue, and fallback. Submit each row through the same channels production uses, including API and web capture, because callers may need to request assignment-rule execution. Convert one matched Lead into an existing Account and Contact and another into new records. Verify field mappings, Campaign Member history, ownership, duplicate warnings, and whether Opportunity creation follows the documented qualification decision.

## Summary

Lead configuration combines definitions, ordered routing, safe conversion, duplicate management, and service-level monitoring. The technical setup must reflect an owned business process.

## References

- https://help.salesforce.com/s/articleView?id=sf.leads.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.leads_convert.htm&type=5
