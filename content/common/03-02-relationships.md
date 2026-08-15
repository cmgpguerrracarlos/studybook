---
id: common03-02
slug: lookup-and-master-detail-relationships
title: Lookup and Master-Detail Relationships
summary: Choose relationship behavior from ownership, deletion, sharing, and aggregation requirements.
module: data-modeling
moduleTitle: Data Modeling, Relationships, Schema Design, and Data Integrity
track: common
level: intermediate
order: 2
objectives: [Compare lookup and master-detail, Explain cascade behavior, Identify relationship cardinality]
prerequisites: [common03-01]
tags: [relationships, lookup, master-detail, rollups]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Object Relationships
    url: https://trailhead.salesforce.com/content/learn/modules/data_modeling/object_relationships
---

# Lookup and Master-Detail Relationships

Relationships connect records and determine more than navigation. They influence requiredness, ownership, sharing, deletion, aggregation, query shape, and locking.

## Lookup

A lookup is a flexible reference. Depending on configuration it can be optional or required, and deletion behavior can clear or restrict the reference. The child usually retains independent ownership and sharing.

## Master-detail

Master-detail makes the detail dependent on its master. The master controls ownership and access, deleting the master cascades to details, and roll-up summary fields can aggregate detail values. These consequences suit true composition, such as invoice lines belonging entirely to one invoice.

> **Common mistake:** Selecting master-detail only to obtain roll-up summaries. Cascade deletion and inherited ownership are architectural commitments.

Many-to-many relationships use a junction object with relationships to two parents. The junction can hold relationship facts such as role, effective date, or allocation. Consider uniqueness so the same pair is not created accidentally.

Relationship names become SOQL and API contracts. Define cardinality and maximum concentration: millions of children under one parent can cause skew, locking, and UI problems even when the schema is logically valid.

> **Field note:** Ask what should happen when either record is deleted, transferred, made private, or merged. Those answers usually reveal the correct relationship type.

## Summary

Choose lookup, master-detail, or junction patterns from lifecycle and access semantics, not diagram appearance. Model cardinality, deletion, ownership, sharing, and scale together.

## References

- [Object Relationships](https://trailhead.salesforce.com/content/learn/modules/data_modeling/object_relationships)
