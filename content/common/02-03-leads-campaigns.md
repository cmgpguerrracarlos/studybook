---
id: common02-03
slug: leads-and-campaigns
title: Leads, Campaigns, and Qualification
summary: Represent prospective interest, campaign membership, qualification, and conversion without losing attribution.
module: crm-and-business-processes
moduleTitle: CRM Concepts, Standard Objects, and Business Processes
track: common
level: intermediate
order: 3
objectives: [Explain Lead lifecycle, Design qualification evidence, Preserve campaign attribution through conversion]
prerequisites: [common02-02]
tags: [leads, campaigns, conversion, qualification]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Leads and Opportunities
    url: https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience
---

# Leads, Campaigns, and Qualification

A Lead represents an unqualified person or company interest in organizations that use the Lead model. Campaigns organize marketing initiatives, and Campaign Members connect Leads or Contacts with response status.

## Qualification

Define what makes a lead ready for conversion: verified identity, need, fit, timeline, consent, or an accepted sales action. Status values should describe observable progress. Validation belongs at the point where information becomes required, not at initial capture when it may be unknown.

Conversion creates or matches an Account and Contact and can create an Opportunity. Map custom fields deliberately and test automation on both source and resulting records. Conversion is not a substitute for deduplication.

> **Common mistake:** Converting every inbound record immediately. This creates duplicate Contacts and Accounts and removes the useful distinction between interest and qualified relationship.

## Campaign attribution

Campaign Member statuses must have consistent meanings within a campaign type. Mark response statuses correctly so reports distinguish invitation from engagement. Primary Campaign Source provides one attribution view on Opportunities; campaign influence features can represent broader involvement according to configuration.

Integrations should use stable campaign and person identifiers and reconcile retries. Consent and communication preferences must be handled according to organizational policy and applicable law.

> **Field note:** Measure qualification conversion and time by source, but audit whether automation or required fields are biasing which leads reach the measured stage.

## Summary

Leads separate early interest from established customer identity. Define qualification evidence, map conversion, govern duplicates, and preserve campaign response and attribution semantics.

## References

- [Leads and Opportunities](https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience)
