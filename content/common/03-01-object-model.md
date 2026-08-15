---
id: common03-01
slug: objects-fields-and-records
title: Objects, Fields, and Records
summary: Model business concepts using standard and custom objects with purposeful fields.
module: data-modeling
moduleTitle: Data Modeling, Relationships, Schema Design, and Data Integrity
track: common
level: beginner
order: 1
objectives: [Distinguish objects fields and records, Prefer standard objects where suitable, Define field purpose and ownership]
prerequisites: [common02-01]
tags: [objects, fields, schema, data-model]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Data Modeling
    url: https://trailhead.salesforce.com/content/learn/modules/data_modeling
---

# Objects, Fields, and Records

An object defines a category of records; fields define facts each record can store. Standard objects encode common CRM concepts. Custom objects extend the model for organization-specific concepts.

## Model a business concept

Before adding an object, define its identity, owner, lifecycle, volume, security, retention, reporting role, and relationships. Prefer a standard object when its semantics fit. Recreating Case or Opportunity as a custom object forfeits standard behavior and ecosystem compatibility.

Choose field types from meaning: Date for a calendar day, Datetime for an instant, Currency for monetary values, Picklist for controlled states, and Checkbox for a true binary fact. Names, help text, defaults, and requiredness form the user contract.

> **Common mistake:** Adding fields for possible future reporting without an owner or collection point. Unused schema increases layouts, permissions, integrations, and maintenance.

API names are durable interfaces. A relabel can preserve an API name, but changing meaning underneath an existing name confuses code and integrations. Record field purpose, source, authority, sensitivity, and retirement criteria.

Formula fields derive values at read time and are useful for transparent calculations, but complex cross-object formulas can affect query and reporting performance. Store values only when a historical snapshot or integration contract requires it.

> **Field note:** Every stored field should answer who sets it, when it becomes valid, and what decision consumes it.

## Summary

Use objects for durable business entities and fields for well-owned facts. Prefer standard semantics, stable APIs, appropriate types, and documented lifecycle over speculative schema growth.

## References

- [Data Modeling](https://trailhead.salesforce.com/content/learn/modules/data_modeling)
