---
id: admin-12-03
slug: safe-bulk-data-change
title: Safe Bulk Data Change
summary: Plan bulk updates, deletes, ownership transfers, and backfills with reconciliation and rollback.
module: data-management
moduleTitle: Data Import, Export, Quality, Deduplication, Backup, and Governance
track: administrator
level: advanced
order: 3
objectives: [Design a bulk-change runbook, Control automation impact, Reconcile outcomes]
prerequisites: [admin-12-02]
tags: [bulk-update, migration, rollback]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Data Loader Operations
    url: https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader.htm
  - title: Mass Transfer Records
    url: https://help.salesforce.com/s/articleView?id=sf.admin_transfer.htm&type=5
---

# Safe Bulk Data Change

Bulk changes magnify every assumption. Use a runbook containing scope query, selection count, backup, transformation, batch size, automation expectations, approvals, timing, monitoring, reconciliation, rollback, and owner.

Export the record IDs and every field needed to restore the pre-change state. Do not rely on the Recycle Bin as the only recovery mechanism. For deletes, understand cascade effects and retention. For ownership transfer, assess sharing recalculation, account teams, open activities, queues, and notification behavior.

> **Common mistake:** Disabling automation without a plan to restore the business invariants it normally enforces.

Test with representative records including nulls, maximum lengths, restricted picklists, locked records, multiple currencies, and high-child-count parents. Coordinate integration pauses or idempotency so upstream systems do not overwrite the migration.

Reconciliation should be predetermined: intended count, success/error count, before/after distributions, key aggregates, orphan checks, duplicates, automation errors, and business samples. Retain job IDs and files under secure storage rules.

If errors exceed a threshold, stop. Partial success may be safe to retry only when the operation is idempotent and the retry set is exact.

## Field practice

For a planned ownership transfer, export the exact record IDs plus old OwnerId, relevant team fields, status, and last-modified timestamp. Define a stop threshold for lock errors and unexpected automation failures. Test a batch containing parents with many children and users in different roles, then compare sharing access and open activities before and after. The rollback file must be directly usable by ID; a broad pre-change export without a scoped restoration mapping is insufficient.

## Summary

Bulk data work is a release. Back up precisely, test automation and scale, define stop conditions, and reconcile business meaning—not just row counts.

## References

- https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader.htm
- https://help.salesforce.com/s/articleView?id=sf.admin_transfer.htm&type=5
