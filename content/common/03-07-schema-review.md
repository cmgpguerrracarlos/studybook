---
id: common03-07
slug: schema-design-review
title: Schema Design Review
summary: Review a Salesforce data model for meaning, access, scale, integration, reporting, and evolution.
module: data-modeling
moduleTitle: Data Modeling, Relationships, Schema Design, and Data Integrity
track: common
level: advanced
order: 7
objectives: [Review schema decisions, Detect skew and coupling, Record evolution and ownership]
prerequisites: [common03-02, common03-05, common03-06]
tags: [schema-review, architecture, scale, governance]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Well-Architected Data Integrity
    url: https://architect.salesforce.com/well-architected/trusted/data-integrity
---

# Schema Design Review

A schema review checks whether the data model will remain understandable and operable under real volume, security, integration, reporting, and change.

## Review checklist

For each object, state business meaning, identity, system of record, owner, lifecycle, volume, growth, sensitivity, and retention. For each relationship, state cardinality, deletion, ownership, sharing, aggregation, and maximum concentration. For critical fields, state type, null meaning, source, authority, allowed values, and consumers.

> **Common mistake:** Reviewing only the entity diagram. A visually clean model can still have unbounded children, ambiguous identity, or impossible retention.

Check standard-object fit before custom creation. Identify duplicate representations of the same fact. Review formulas and rollups for runtime cost, validation for migration impact, record types for genuine process variation, and external IDs for integration reconciliation.

Model scale using distribution, not averages. One parent with enormous child volume can cause skew even when average cardinality is low. Estimate reports, list views, automation, sharing, and bulk operations against that shape.

Plan evolution: additive change, data migration, dual-read or dual-write period if required, consumer cutover, evidence, and eventual removal. Assign owners to data quality and metadata lifecycle.

> **Field note:** Ask a developer, administrator, reporting owner, security owner, and data steward to review the same model; each sees different failure modes.

## Summary

Schema quality combines semantics, lifecycle, security, scale, and compatibility. Review distributions and consumers, record authority, and plan how every important element can evolve.

## References

- [Well-Architected Data Integrity](https://architect.salesforce.com/well-architected/trusted/data-integrity)
