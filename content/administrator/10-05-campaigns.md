---
id: admin-10-05
slug: campaigns-and-attribution
title: Campaigns and Attribution
summary: Organize marketing initiatives, member responses, hierarchies, and influence reporting.
module: sales-cloud
moduleTitle: Sales Cloud — Leads, Accounts, Contacts, Opportunities, Campaigns, and Forecasting
track: administrator
level: intermediate
order: 5
objectives: [Structure campaign hierarchies, Govern member statuses, Explain attribution limits]
prerequisites: [admin-10-02]
tags: [campaigns, attribution, marketing]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Campaigns
    url: https://help.salesforce.com/s/articleView?id=sf.campaigns.htm&type=5
  - title: Campaign Influence
    url: https://help.salesforce.com/s/articleView?id=sf.campaigns_influence.htm&type=5
---

# Campaigns and Attribution

Campaigns represent marketing initiatives; Campaign Members connect Leads and Contacts with response status. Define campaign types, hierarchy conventions, ownership, planned/actual cost, and status values before importing members.

Member statuses are campaign-specific and one or more can count as “responded.” Standardize them by campaign type so response metrics remain comparable. Preserve source-system identifiers for idempotent loads and control who may mass-update member statuses.

Campaign hierarchies support rollup views across programs and tactics. Keep hierarchy depth understandable and use a naming convention containing time period and initiative identity.

> **Common mistake:** Presenting campaign influence as objective causal truth. Attribution models allocate credit according to rules and data completeness; they do not prove causation.

Define how leads/contacts associate with opportunities, what time window counts, which model is authoritative, and how users interpret primary campaign source versus broader influence. Reconcile spend, members, responses, pipeline, and revenue by stable reporting definitions.

Privacy and consent requirements apply to member creation and outreach. Campaign membership is not itself permission to contact.

## Field practice

Configure a webinar Campaign with standardized Member Status values such as Invited, Registered, Attended, and No Show, marking only meaningful engagement as Responded. Load a small idempotent sample using external member keys, then associate influenced Opportunities through the organization’s chosen model. Reconcile unique members, responses, pipeline, and revenue to source data. Document the attribution window and exclusions so stakeholders do not interpret allocated influence as proof that the campaign caused each sale.

## Summary

Reliable campaign reporting depends on governed types, member statuses, hierarchy, identity matching, and honest interpretation of attribution models.

## References

- https://help.salesforce.com/s/articleView?id=sf.campaigns.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.campaigns_influence.htm&type=5
