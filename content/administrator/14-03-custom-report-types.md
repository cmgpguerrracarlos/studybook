---
id: admin-14-03
slug: custom-report-type-design
title: Custom Report Type Design
summary: Design maintainable object relationships and field layouts for governed self-service analytics.
module: reports-dashboards
moduleTitle: Reports, Report Types, Dashboards, Folders, and Analytics Security
track: administrator
level: advanced
order: 3
objectives: [Design relationship inclusion, Curate report-type fields, Evolve report types safely]
prerequisites: [admin-14-01]
tags: [custom-report-types, analytics-model]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Custom Report Types
    url: https://help.salesforce.com/s/articleView?id=sf.reports_defining_report_types.htm&type=5
  - title: Report Type Considerations
    url: https://help.salesforce.com/s/articleView?id=sf.reports_report_type_guidelines.htm&type=5
---

# Custom Report Type Design

A custom report type is a governed semantic layer. Choose a primary object that matches the row grain, then define each related object as required (“must have”) or optional (“may or may not have”). This choice can exclude records silently.

Give the report type a user-centered name, description, category, owner, and use-case examples. Curate the field layout into meaningful sections; hide administrative clutter while retaining stable analytical keys.

> **Common mistake:** Adding every reachable field. Self-service becomes slower and users select semantically wrong fields with similar labels.

Use “Add fields related via lookup” cautiously: it improves convenience but increases coupling to schema and security. Field-level security still applies. Test with records that have and lack every optional child, plus users with different access.

Before changing relationship logic, inventory dependent reports and dashboards. A change can alter historical results without editing those assets. Clone for incompatible semantics, migrate consumers, compare results, and retire the old type after an observation period.

## Field practice

Create a fixture with three Accounts: one with Cases and Contacts, one with Contacts only, and one with neither. Evaluate candidate custom report-type relationships and write the expected row population before building them. Confirm which parent values repeat at child grain. Curate only approved fields into labeled sections, then test as a user lacking a sensitive Contact field. This proves inclusion semantics, grain, and field security before self-service consumers build dependent assets.

## Summary

Custom report types encode population and grain. Curate them like public APIs and version incompatible analytical meaning deliberately.

## References

- https://help.salesforce.com/s/articleView?id=sf.reports_defining_report_types.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.reports_report_type_guidelines.htm&type=5
