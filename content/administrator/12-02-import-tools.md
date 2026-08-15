---
id: admin-12-02
slug: import-tools-and-mapping
title: Import Tools and Mapping
summary: Select an import mechanism and prepare deterministic mappings, identifiers, ownership, and validation.
module: data-management
moduleTitle: Data Import, Export, Quality, Deduplication, Backup, and Governance
track: administrator
level: intermediate
order: 2
objectives: [Choose an import tool, Prepare source data, Map identities and relationships]
prerequisites: [admin-12-01]
tags: [data-import-wizard, data-loader, mapping]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Data Import Wizard
    url: https://help.salesforce.com/s/articleView?id=sf.data_import_wizard.htm&type=5
  - title: Data Loader
    url: https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/
---

# Import Tools and Mapping

Choose the mechanism from object support, volume, repeatability, transformation, automation behavior, and operator skill. Data Import Wizard offers guided imports for supported objects and matching. Data Loader supports broader bulk insert, update, upsert, export, and delete operations. Integrations or ETL belong in governed pipelines.

Profile source data before mapping: encoding, dates, decimal conventions, picklist values, blank semantics, duplicates, keys, owners, parents, and invalid references. Transform outside the production import so the steps are reviewable and repeatable.

Use External ID fields and upsert for idempotent loads when the source has durable keys. Never match business identity solely on a mutable display name. Load parents before children and preserve a crosswalk from source IDs to Salesforce IDs when necessary.

> **Common mistake:** Testing only that rows succeeded. A successful DML operation can still produce wrong owners, defaults, relationships, currencies, or automation effects.

Create a mapping specification for every column: source meaning, target API name, transformation, null behavior, default, validation, and reconciliation. Run a small representative batch in a sandbox, capture success/error files, and inspect downstream automation and sharing.

## Field practice

Prepare a ten-row migration fixture containing a new parent, an existing parent, a duplicate external key, an invalid picklist, a blank optional field, a blank intended to clear data, an unknown owner, a non-ASCII name, and two child records. Execute the same mapping in a sandbox with the selected tool. Preserve success and error files, then reconcile source keys, Salesforce IDs, relationships, ownership, defaults, automation side effects, and rejected rows before approving the production runbook.

## Summary

Reliable imports are deterministic data migrations. Tool choice matters less than durable identity, explicit mapping, representative tests, and reconciliation.

## References

- https://help.salesforce.com/s/articleView?id=sf.data_import_wizard.htm&type=5
- https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/
