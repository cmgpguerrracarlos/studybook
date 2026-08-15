---
id: admin-14-06
slug: report-performance-and-scale
title: Report Performance and Scale
summary: Keep analytics responsive with selective filters, controlled joins, sustainable schedules, and archive-aware design.
module: reports-dashboards
moduleTitle: Reports, Report Types, Dashboards, Folders, and Analytics Security
track: administrator
level: advanced
order: 6
objectives: [Diagnose slow reports, Design selective populations, Manage dashboard and subscription load]
prerequisites: [admin-14-03]
tags: [report-performance, scale, selective-filters]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Improve Report Performance
    url: https://help.salesforce.com/s/articleView?id=sf.reports_performance_tips.htm&type=5
  - title: Large Data Volumes
    url: https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/
---

# Report Performance and Scale

Slow reports often combine a broad population, complex relationships, many calculations, and high-volume data. Start by confirming the question; a narrower decision usually permits a narrower query.

Use selective filters on governed fields, bounded date ranges, and the simplest report type. Remove unused columns, excessive cross-filters, and unnecessary joined blocks. Summary formulas and unique counts add value but should be measured at production-like volume.

> **Field note:** Do not solve a slow operational report by granting broader access or exporting all data. Fix population, model, or lifecycle.

Dashboard refreshes and report subscriptions create scheduled load. Stagger high-cost schedules, remove unused subscriptions, and monitor failures. Archive strategy should preserve required analytics through an appropriate store or aggregate, rather than leave unlimited operational data online.

Capture report name, running context, row population, duration, frequency, consumers, and business priority. Optimize the highest-impact assets first and retest after schema or sharing changes.

## Field practice

Profile a slow Opportunity report by recording report type, row population, date span, filters, cross-filters, formulas, duration, frequency, and viewers. Create a bounded variant using the decision’s actual time window and remove unused columns and relationships. Compare results and runtime with representative data. If an archive is proposed, specify which aggregates remain online and how users retrieve detail. Performance improvement is accepted only when semantic reconciliation still matches the original business question.

## Summary

Analytics performance depends on question scope, selective data, relationship complexity, schedule governance, and retention—not cosmetic dashboard changes.

## References

- https://help.salesforce.com/s/articleView?id=sf.reports_performance_tips.htm&type=5
- https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/
