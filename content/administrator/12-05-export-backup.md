---
id: admin-12-05
slug: export-backup-and-recovery
title: Export, Backup, and Recovery
summary: Separate reporting exports from recoverable backups and rehearse restoration procedures.
module: data-management
moduleTitle: Data Import, Export, Quality, Deduplication, Backup, and Governance
track: administrator
level: advanced
order: 5
objectives: [Distinguish export and backup, Define recovery objectives, Rehearse restoration]
prerequisites: [admin-12-03]
tags: [backup, export, recovery]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Data Export Service
    url: https://help.salesforce.com/s/articleView?id=sf.admin_exportdata.htm&type=5
  - title: Backup and Restore
    url: https://help.salesforce.com/s/articleView?id=sf.backup_restore.htm&type=5
---

# Export, Backup, and Recovery

An export is not automatically a backup. A recoverable backup needs adequate scope, frequency, retention, security, metadata/context, relationship ordering, and a tested restoration process. Define recovery point objective (acceptable data loss) and recovery time objective (acceptable restoration time).

The Data Export service can produce periodic data files, subject to edition and scheduling considerations. Organizations may use Salesforce Backup and Restore or third-party products after risk review. Configuration metadata and external files require their own protection strategies.

> **Common mistake:** Claiming recovery readiness because CSV files exist. Without keys, relationship order, permissions, automation handling, and rehearsal, files may not restore useful state.

Encrypt backups, limit access, log retrieval, and align retention with privacy requirements. Store manifest information: org, export time, object coverage, checksums, schema/release, and owner. Avoid copying production data into unmanaged local folders.

Rehearse a bounded restore in a nonproduction environment. Test parent-child order, record ownership, audit fields where allowed, files, duplicate rules, validation, automation, and reconciliation. Document destructive-event triage so teams preserve evidence before repair.

## Field practice

Rehearse restoration of one Account with Contacts, Opportunities, Files, and a custom child object into an isolated environment. Start from the backup manifest and checksums, map original IDs to restored IDs, load parents before children, and control validation and automation explicitly. Compare row counts, relationship integrity, owners, key aggregates, and file hashes. Record elapsed time and missing capabilities against the recovery objectives; the exercise should produce remediation work, not simply a declaration that the CSV imported.

## Summary

Recovery is a practiced capability, not a file. Set objectives, protect backup material, preserve context, and verify restoration with business-level reconciliation.

## References

- https://help.salesforce.com/s/articleView?id=sf.admin_exportdata.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.backup_restore.htm&type=5
