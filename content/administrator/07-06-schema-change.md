---
id: admin-07-06
slug: schema-change-management
title: Schema Change Management
summary: Evolve objects and fields without breaking data, automation, reports, or integrations.
module: object-manager-data-model
moduleTitle: Object Manager, Fields, Relationships, Record Types, and Business Processes
track: administrator
level: advanced
order: 6
objectives: [Inventory metadata dependencies, Plan expand-migrate-contract changes, Validate rollback and data repair]
prerequisites: [admin-07-04, admin-07-05]
tags: [schema, change-management, dependencies]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Where Is This Used
    url: https://help.salesforce.com/s/articleView?id=sf.fields_references.htm&type=5
  - title: Change Sets
    url: https://help.salesforce.com/s/articleView?id=sf.changesets.htm&type=5
---

# Schema Change Management

An API name is a contract. Fields and objects are referenced by formulas, validation rules, Flow, Apex, Lightning pages, reports, integrations, data pipelines, and documentation. A change that looks local in Object Manager can have a wide blast radius.

## Expand, migrate, contract

For risky changes, use three stages. **Expand** by adding the new field or relationship without removing the old one. **Migrate** data and update producers and consumers, temporarily synchronizing values when necessary. **Contract** only after monitoring confirms that nothing depends on the old contract.

Use “Where is this used?”, metadata search, source control, report inventory, and integration catalogs. No single dependency view is complete. Profile existing data for invalid values, nulls, length, uniqueness, and relationship orphans before migration.

> **Common mistake:** Renaming a label and assuming every integration follows it. Integrations commonly depend on API names, value codes, and semantic expectations that labels do not reveal.

Define reconciliation queries and counts before moving data. Compare totals, null rates, distinct values, samples, and business aggregates. A rollback is not simply redeploying old metadata if data was transformed; preserve an export or reversible mapping.

Communicate deprecations with owners and dates. Mark old fields clearly, remove them from creation paths, and watch for continued writes. Delete only after the agreed observation window and backup.

## Summary

Safe schema evolution separates compatibility from cleanup. Inventory consumers, expand first, reconcile data, observe usage, and contract last.

## References

- https://help.salesforce.com/s/articleView?id=sf.fields_references.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.changesets.htm&type=5
