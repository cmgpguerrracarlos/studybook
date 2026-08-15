---
id: admin-07-01
slug: object-modeling-decisions
title: Object Modeling Decisions
summary: Translate business concepts into maintainable standard and custom objects.
module: object-manager-data-model
moduleTitle: Object Manager, Fields, Relationships, Record Types, and Business Processes
track: administrator
level: beginner
order: 1
objectives: [Choose between standard and custom objects, Define object boundaries, Document a conceptual model]
prerequisites: []
tags: [object-manager, data-model, custom-objects]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Data Modeling on Trailhead
    url: https://trailhead.salesforce.com/content/learn/modules/data_modeling
  - title: Object Manager
    url: https://help.salesforce.com/s/articleView?id=sf.customize_objects.htm&type=5
---

# Object Modeling Decisions

A Salesforce object represents a durable business concept, not a screen or spreadsheet tab. Begin with nouns and lifecycles: Customer, Application, Inspection, Subscription. Reuse standard objects when their semantics and platform behavior fit; create a custom object when the concept has an independent identity, ownership, security boundary, and reporting need.

## Model the business first

Write a short definition for each candidate object, identify its natural key, owner, lifecycle states, volume, retention period, and relationships. Test ambiguous terms with examples. If two departments use “account” differently, a configuration decision made before semantic agreement will create long-term reporting debt.

Avoid an object per process step. A status field often models progression better than seven nearly identical objects. Conversely, avoid putting a repeating collection into numbered fields such as `Product_1__c`, `Product_2__c`; a child object preserves cardinality and reporting.

> **Common mistake:** Copying a legacy database schema field-for-field. Salesforce security, automation, search, ownership, and limits reward a model designed for platform behavior.

## Decision record

Create an entity-relationship diagram and a data dictionary. For every object record why it exists, standard/custom choice, expected volume, ownership, sharing model, integration system of record, sensitive classification, and archival plan. Validate representative transactions: creation, correction, cancellation, merge, reassignment, and deletion.

Object labels can change, but API names are durable contracts used by formulas, automation, integrations, and code. Choose API names carefully and avoid encoding temporary department names.

## Summary

Good object design begins with business meaning and lifecycle. Reuse platform semantics, model repeating data relationally, and document durable contracts before configuration.

## References

- https://trailhead.salesforce.com/content/learn/modules/data_modeling
- https://help.salesforce.com/s/articleView?id=sf.customize_objects.htm&type=5
