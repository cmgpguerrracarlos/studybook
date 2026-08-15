---
id: common01-05
slug: salesforce-ecosystem-and-appexchange
title: The Salesforce Ecosystem and AppExchange
summary: Evaluate platform products, packages, partners, and learning resources without losing architectural ownership.
module: platform-ecosystem
moduleTitle: Platform Ecosystem, Multitenancy, Metadata, Orgs, and Releases
track: common
level: intermediate
order: 5
objectives: [Identify ecosystem components, Evaluate package fit and risk, Define ownership for installed capabilities]
prerequisites: [common01-01]
tags: [ecosystem, appexchange, packages, trailhead]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: AppExchange
    url: https://appexchange.salesforce.com/
  - title: Trailhead
    url: https://trailhead.salesforce.com/
---

# The Salesforce Ecosystem and AppExchange

Salesforce Platform connects first-party clouds, AppExchange applications, partner implementations, open-source tools, Trailhead learning, and customer-built applications. The ecosystem accelerates delivery, but every installed capability becomes part of the org's security and release surface.

## Evaluate before building or buying

Start with the business outcome and current platform capability. Compare configuration, custom code, and a package across functional fit, permissions, data storage, integration, limits, upgrade model, accessibility, localization, support, total cost, and exit strategy.

An AppExchange security review is useful evidence, not a replacement for customer assessment. Inspect package permissions, external connections, data processing, licenses, release history, and vendor support. Test in a non-production environment with realistic personas.

> **Common mistake:** Installing a package directly in production to “see whether it works.” Installation can add objects, code, permissions, scheduled jobs, and user-visible components.

## Package ownership

Assign an internal owner even when a vendor supplies the software. Inventory license assignments, connected apps, named credentials, scheduled work, integration users, and business processes that depend on it. Review release notes and test upgrades against local automation.

Uninstallability matters. Determine what happens to package data, reports, references, and integrations if the capability is retired. Avoid custom logic that reaches deeply into undocumented package behavior.

## Learning sources

Use official documentation for exact behavior and limits. Trailhead is structured practice, release notes describe seasonal change, and Developer documentation covers APIs and code. Community material can add perspective but may reflect an older release or different edition.

> **Field note:** Record the Salesforce release, product edition, licenses, and enabled features alongside any solution decision; “Salesforce supports it” may depend on all four.

## Summary

The ecosystem expands the platform through products, packages, partners, and learning resources. Adopt capabilities through deliberate fit, security, lifecycle, ownership, and exit analysis.

## References

- [AppExchange](https://appexchange.salesforce.com/)
- [Trailhead](https://trailhead.salesforce.com/)
