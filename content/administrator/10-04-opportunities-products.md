---
id: admin-10-04
slug: opportunities-products-and-pricing
title: Opportunities, Products, and Pricing
summary: Configure a measurable opportunity process and consistent product catalog.
module: sales-cloud
moduleTitle: Sales Cloud — Leads, Accounts, Contacts, Opportunities, Campaigns, and Forecasting
track: administrator
level: intermediate
order: 4
objectives: [Define opportunity stages, Configure products and price books, Improve pipeline integrity]
prerequisites: [admin-10-03]
tags: [opportunities, products, price-books]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Opportunities
    url: https://help.salesforce.com/s/articleView?id=sf.opportunities.htm&type=5
  - title: Products and Price Books
    url: https://help.salesforce.com/s/articleView?id=sf.products.htm&type=5
---

# Opportunities, Products, and Pricing

An Opportunity represents a specific potential revenue event. Stages should have observable entry and exit criteria, expected probability behavior, forecast category mapping, and a clear definition of Closed Won and Closed Lost.

Require the next information needed to manage risk: amount, close date, next step, primary contact or roles, products, and loss reason at appropriate stages. Use validation or guided actions without making early qualification burdensome.

Products define what is sold. Price Books make products available at prices for a sales context; Opportunity Products capture quantity, price, and schedule details. Establish product and pricing ownership, effective-date process, currency behavior, and archival rules.

> **Common mistake:** Overwriting catalog prices to reflect a negotiated deal. The transactional line item should preserve the negotiated value while catalog governance remains controlled.

Monitor stage aging, close-date pushes, opportunities without activities or contact roles, missing products, large discounts, and stale pipeline. Opportunity teams support collaboration; splits and territory features require explicit business design.

Automation should not silently advance stages based on incomplete proxies. Make exception logic explainable and provide repair paths for integrations or imports.

## Summary

Opportunity quality comes from observable stages, disciplined data requirements, governed products and prices, and monitoring that exposes stale or incomplete pipeline.

## References

- https://help.salesforce.com/s/articleView?id=sf.opportunities.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.products.htm&type=5
