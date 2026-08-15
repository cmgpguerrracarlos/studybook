---
id: common04-03
slug: list-views-search-and-productivity
title: List Views, Search, and Productivity
summary: Build reliable work queues with filters, ownership, mass actions, and actionable columns.
module: lightning-experience
moduleTitle: Lightning Experience, Navigation, Productivity, and Mobile Fundamentals
track: common
level: intermediate
order: 3
objectives: [Design list views as work queues, Select actionable columns, Govern shared filters]
prerequisites: [common04-01]
tags: [list-views, search, productivity, filters]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Work with List Views
    url: https://trailhead.salesforce.com/content/learn/modules/lex_migration_whatsnew/lex_migration_whatsnew_crm
---

# List Views, Search, and Productivity

A list view is a reusable query and work surface. Good lists identify records requiring action, show the fields needed to decide, and expose safe mass actions.

Name lists from the user's task: “My Unassigned High-Priority Cases” is clearer than “Case Filter 3.” Filter from stable fields with maintained data quality. Select columns that explain why the record appears and what should happen next.

> **Common mistake:** Sharing a list with “All records” visibility when its filters expose sensitive data to users who otherwise have record access. List sharing and record sharing solve different concerns.

Inline editing and mass actions accelerate work but can trigger validation, Flow, Apex, assignment, and integrations on many records. Test bulk behavior and partial failure messages. Limit mass actions to states where one operation has consistent meaning.

Global search supports discovery; list views support repeatable operations. Reports support analysis. Do not force one tool to serve all three needs.

Review shared lists for owner, audience, filter semantics, obsolete fields, and performance. A queue based on a status no one maintains is misleading.

> **Field note:** Measure whether a work list reaches zero or an agreed service threshold; that makes its operational purpose testable.

## Summary

Design list views as owned, secure work queues with meaningful filters, columns, and bulk-safe actions. Use search for discovery and reports for analysis.

## References

- [Lightning CRM Productivity](https://trailhead.salesforce.com/content/learn/modules/lex_migration_whatsnew/lex_migration_whatsnew_crm)
