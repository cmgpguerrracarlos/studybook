---
id: admin-14-02
slug: report-formats-filters-and-formulas
title: Report Formats, Filters, and Formulas
summary: Build tabular, summary, matrix, and joined reports with controlled filters and calculations.
module: reports-dashboards
moduleTitle: Reports, Report Types, Dashboards, Folders, and Analytics Security
track: administrator
level: intermediate
order: 2
objectives: [Choose a report format, Apply stable filters, Use row and summary formulas correctly]
prerequisites: [admin-14-01]
tags: [report-builder, filters, formulas]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Build Reports
    url: https://help.salesforce.com/s/articleView?id=sf.reports_builder.htm&type=5
  - title: Report Formulas
    url: https://help.salesforce.com/s/articleView?id=sf.reports_formulas.htm&type=5
---

# Report Formats, Filters, and Formulas

Tabular reports list rows. Summary reports group rows and calculate subtotals. Matrix reports group by rows and columns. Joined reports compare blocks with compatible dimensions. Choose the simplest format that answers the question.

Standard, field, relative-date, cross, and row-limit filters shape population. Verify the report's date field; “Current Quarter” on Created Date answers a different question from the same range on Close Date. Lock critical filters in distributed reports when consumers should not redefine the metric.

Row-level formulas calculate per row; summary formulas calculate aggregates at grouping levels. Know whether a percentage uses record count, unique count, or a sum. Guard division by zero and describe units.

> **Field note:** A beautiful chart cannot rescue an unstable denominator. Validate the underlying table and grouping totals first.

Use bucket fields for exploratory categorization, but place durable business classifications in governed schema when many reports need them. Test nulls, multi-currency behavior, renamed picklist values, and detail suppression.

## Field practice

Build a summary report of pipeline by owner and stage, then add a summary formula for each stage’s percentage of the owner total. Test an owner with zero amount, multiple currencies, null product data, and no current-quarter Opportunities. Lock the Close Date range and open-stage criteria if they define an official metric. Drill from the percentage to detail rows and confirm that every displayed aggregate can be reconciled without hidden bucket or cross-filter assumptions.

## Summary

Report format follows the analytical shape. Filters define the population, while formulas require explicit grain, units, and denominator.

## References

- https://help.salesforce.com/s/articleView?id=sf.reports_builder.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.reports_formulas.htm&type=5
