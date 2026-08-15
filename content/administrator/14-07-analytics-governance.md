---
id: admin-14-07
slug: analytics-governance-and-certification
title: Analytics Governance and Certification
summary: Maintain a trusted catalog of metrics and assets through ownership, validation, change control, and retirement.
module: reports-dashboards
moduleTitle: Reports, Report Types, Dashboards, Folders, and Analytics Security
track: administrator
level: advanced
order: 7
objectives: [Certify trusted analytics, Detect metric drift, Retire obsolete assets safely]
prerequisites: [admin-14-05, admin-14-06]
tags: [analytics-governance, certification, catalog]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Reports and Dashboards
    url: https://help.salesforce.com/s/articleView?id=sf.rd_reports_dashboards.htm&type=5
  - title: Setup Audit Trail
    url: https://help.salesforce.com/s/articleView?id=sf.monitorsetup.htm&type=5
---

# Analytics Governance and Certification

Certified analytics tells users which metric and asset are authoritative. Certification should require owner, definition, population, grain, filters, security review, reconciliation evidence, refresh behavior, and review date.

Maintain a catalog linking KPIs to source reports and dashboards. Detect near-duplicate names and definitions. A governance group should resolve semantic conflicts; administrators should not silently choose between finance and sales definitions.

> **Common mistake:** Marking a dashboard “official” without controlling its source reports. Editors can change the metric underneath the label.

Use separate development and governed folders. Restrict edit access to certified assets and test changes before promotion. Compare before/after totals when report types, fields, sharing, currencies, or fiscal periods change.

Review ownership and usage quarterly. Announce deprecation, identify subscriptions and embedded links, provide replacement, observe, then retire. Preserve historical definitions where trends cross a metric change.

## Field practice

Certify one KPI by writing its name, owner, grain, numerator, denominator, currency, date field, exclusions, security context, source report, dashboard consumers, and review date. Clone the source report into a development folder, change one filter, and compare totals across boundary cases before promotion. Restrict editor access to the certified copy. Register subscriptions and embedded links so a future incompatible metric change can migrate every consumer rather than silently rewriting historical meaning.

## Summary

Analytics trust is maintained through definitions, lineage, ownership, controlled edits, reconciliation, and explicit retirement—not through a polished chart alone.

## References

- https://help.salesforce.com/s/articleView?id=sf.rd_reports_dashboards.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.monitorsetup.htm&type=5
