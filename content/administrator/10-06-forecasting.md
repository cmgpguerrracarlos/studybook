---
id: admin-10-06
slug: forecasting-and-territories
title: Forecasting and Territories
summary: Configure forecast categories, hierarchies, quotas, and territory access around an agreed revenue model.
module: sales-cloud
moduleTitle: Sales Cloud — Leads, Accounts, Contacts, Opportunities, Campaigns, and Forecasting
track: administrator
level: advanced
order: 6
objectives: [Align stages and forecast categories, Distinguish role and territory models, Validate forecast integrity]
prerequisites: [admin-10-04]
tags: [forecasting, quotas, territories]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Collaborative Forecasts
    url: https://help.salesforce.com/s/articleView?id=sf.forecasts3_overview.htm&type=5
  - title: Enterprise Territory Management
    url: https://help.salesforce.com/s/articleView?id=sf.territories_intro.htm&type=5
---

# Forecasting and Territories

Forecasts aggregate expected revenue by configured dimensions and hierarchy. They are useful only when opportunity stages, forecast categories, amount, close date, ownership, and currency are maintained consistently.

Define which opportunity population and amount field are forecasted, how categories map to stages, who may adjust forecasts, and what adjustments mean. Quotas provide targets for comparison. Document whether management adjustments change interpretation rather than underlying opportunity values.

Enterprise Territory Management can assign accounts and opportunities according to market coverage independent of the user role hierarchy. The role hierarchy models internal visibility; territories model selling coverage. Avoid forcing one structure to represent both.

> **Field note:** A forecast process is a management contract before it is a feature configuration. Agree definitions and cadence first.

Test transfers, split credit, multiple currencies, close-date movement, inactive users, hierarchy changes, and territory reassignment. Reconcile forecast totals against source opportunity reports with documented filters. Monitor overrides, category movement, and late-stage slippage.

Seasonal release changes can affect forecast capabilities; review release notes and sandbox behavior before enabling enhancements.

## Field practice

Before enabling a forecast type, reconcile a representative month at three levels: salesperson, manager, and total business. Map every Opportunity stage to a forecast category, confirm the chosen amount and date fields, load quotas, and test corporate versus user currency. Move one Opportunity between owners and one Account between territories, then compare the forecast hierarchy with source reports. Record how manager adjustments are displayed and why they do not alter underlying Opportunity values.

## Summary

Forecast integrity depends on shared definitions and disciplined opportunity data. Roles and territories solve different structural problems and should be designed separately.

## References

- https://help.salesforce.com/s/articleView?id=sf.forecasts3_overview.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.territories_intro.htm&type=5
