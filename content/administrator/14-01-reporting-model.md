---
id: admin-14-01
slug: reporting-data-model
title: Reporting Data Model
summary: Translate analytical questions into report types, row grain, filters, and trusted metrics.
module: reports-dashboards
moduleTitle: Reports, Report Types, Dashboards, Folders, and Analytics Security
track: administrator
level: beginner
order: 1
objectives: [Define report grain, Select a report type, Document metric semantics]
prerequisites: []
tags: [reports, report-types, analytics]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Reports and Dashboards
    url: https://help.salesforce.com/s/articleView?id=sf.rd_reports_dashboards.htm&type=5
  - title: Report Types
    url: https://help.salesforce.com/s/articleView?id=sf.reports_report_type_guidelines.htm&type=5
---

# Reporting Data Model

Start with a decision and a question, then define the row grain. “One row per Opportunity,” “one row per Opportunity Product,” and “one row per Account with or without Cases” produce different counts and sums.

A report type establishes the primary object, related-object inclusion, and available fields. Standard report types cover common relationships; custom report types express deliberate joins and field exposure. Their relationship choice—records with, or with/without related records—changes the population.

> **Common mistake:** Summing Opportunity Amount in a report whose rows are Opportunity Products. Parent values repeat and inflate totals.

Define filters, date field, date range, currency, status exclusions, ownership scope, and null handling. Create a metric dictionary with business definition, report grain, formula, owner, refresh timing, and limitations. Validate totals against a known sample before publishing.

Reports respect the running user's access. Missing rows may be security, report-type relationship, filter, or data-quality issues; diagnose in that order rather than widening access.

## Field practice

Answer “How many Accounts have an open Case?” using a report type that preserves Accounts with and without Cases, a clear open-status filter, and a unique Account count. Compare this with counting Case rows and explain the difference. Test an Account with three open Cases, one with only closed Cases, and one with none. Document date semantics, sharing context, and denominator so the metric remains stable when another analyst adds Case-level grouping.

## Summary

Trusted reporting begins with explicit grain and population. Report types are analytical contracts, not just field pickers.

## References

- https://help.salesforce.com/s/articleView?id=sf.rd_reports_dashboards.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.reports_report_type_guidelines.htm&type=5
