---
id: common02-04
slug: opportunities-and-sales-process
title: Opportunities and the Sales Process
summary: Model revenue pursuits with stages, products, teams, forecasts, and evidence-based close outcomes.
module: crm-and-business-processes
moduleTitle: CRM Concepts, Standard Objects, and Business Processes
track: common
level: intermediate
order: 4
objectives: [Define Opportunity stages, Connect products and amounts, Improve pipeline and forecast integrity]
prerequisites: [common02-02]
tags: [opportunities, sales-process, pipeline, forecasting]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Opportunities
    url: https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience
---

# Opportunities and the Sales Process

An Opportunity represents a potential revenue transaction. Its stage, amount, close date, owner, products, and related Account support collaboration and forecasting.

## Stage as evidence

Stages should represent buyer and seller evidence, not optimistic percentages. Define entry and exit criteria, required information, expected next action, and closed-lost reasons. Probability may default from stage, but teams need policy for overrides and forecast categories.

Products and Price Books model what is being sold. Opportunity Products provide line-level quantity, price, and schedule context. If Amount is entered independently from products, document which value is authoritative.

> **Common mistake:** Adding many stages to mirror every internal activity. Excess stages create ambiguous transitions and weaken comparable pipeline reporting.

## Ownership and collaboration

Opportunity teams, splits, activities, and account relationships support collaboration. Access must follow selling roles without exposing sensitive deals broadly. Automations should not repeatedly overwrite a salesperson's verified date or probability unless the rule is transparent.

Pipeline reports depend on snapshots of changing facts. Current-stage reports cannot reconstruct every past forecast. Use supported historical or snapshot capabilities when trend evidence is required.

Closed Won should initiate downstream fulfillment only after required commercial controls are satisfied. Closed Lost should capture structured reasons useful for learning without forcing speculative detail.

> **Field note:** Audit aging and skipped stages. They reveal whether users and automation share the intended process semantics.

## Summary

Opportunities turn a sales pursuit into stages, value, products, collaboration, and forecast evidence. Keep stages observable, amounts authoritative, access deliberate, and history adequate for decisions.

## References

- [Leads and Opportunities](https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience)
