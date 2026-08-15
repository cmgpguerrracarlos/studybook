---
id: common03-03
slug: field-types-and-schema-evolution
title: Field Types and Schema Evolution
summary: Select field types and evolve schema without breaking data, automation, reports, or APIs.
module: data-modeling
moduleTitle: Data Modeling, Relationships, Schema Design, and Data Integrity
track: common
level: intermediate
order: 3
objectives: [Choose field types from semantics, Plan compatible field changes, Identify downstream consumers]
prerequisites: [common03-01]
tags: [fields, schema-evolution, compatibility, metadata]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Custom Fields
    url: https://help.salesforce.com/s/articleView?id=platform.custom_field_types.htm&type=5
---

# Field Types and Schema Evolution

Field type encodes validation, storage, UI, query, and integration behavior. Choose the narrowest type that represents the business fact without forcing future ambiguity.

Picklists standardize states; dependent picklists constrain combinations. Text preserves formatting but does not support numeric arithmetic. Date and Datetime answer different questions. Currency behavior interacts with organization currency settings. Encrypted and long-text fields have query and feature limitations that must be reviewed.

> **Common mistake:** Storing dates, amounts, or multi-value lists in text because import is easier. Every consumer must later parse inconsistent meaning.

## Compatible change

Renaming a label may preserve the API name, but changing field meaning breaks users even if deployment succeeds. Type changes can truncate or reject data and affect formulas, Flow, Apex, reports, permissions, and integrations.

For risky change, add a replacement field, deploy compatible readers, migrate and reconcile data, move writers, observe, then retire the original. Preserve historical meaning where reports require it. Search metadata and integration catalogs for consumers before deletion.

Use defaults only when they represent a truthful assumption. A default can conceal missing source data. Help text should explain what belongs in the field, not repeat its label.

> **Field note:** Treat API name, type, allowed values, null meaning, and authority as one field contract.

## Summary

Field types are durable application contracts. Choose them from semantics, evolve them additively, identify every consumer, and never replace unknown data with convenient guesses.

## References

- [Custom Field Types](https://help.salesforce.com/s/articleView?id=platform.custom_field_types.htm&type=5)
