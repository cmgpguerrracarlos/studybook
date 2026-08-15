---
id: common03-06
slug: data-lifecycle-and-retention
title: Data Lifecycle, Retention, and Archival
summary: Govern records from creation through correction, retention, archival, deletion, and legal hold.
module: data-modeling
moduleTitle: Data Modeling, Relationships, Schema Design, and Data Integrity
track: common
level: advanced
order: 6
objectives: [Map data lifecycle, Separate backup from archive, Plan recoverable deletion]
prerequisites: [common03-05]
tags: [data-lifecycle, retention, archive, backup]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Data Management Best Practices
    url: https://architect.salesforce.com/well-architected/trusted/reliable
---

# Data Lifecycle, Retention, and Archival

Data design includes how records leave active use. Retaining everything increases storage, query cost, privacy exposure, and legal discovery; deleting without policy destroys evidence and customer context.

For each data class, define creator, authority, correction process, retention period, legal hold, archive location, deletion approval, and restore objective. Classify attachments, activities, logs, field history, integration payloads, and derived analytics separately from core records.

> **Common mistake:** Calling an export an archive without proving relationships, security, search, retention, and restoration.

Backup supports recovery from loss or corruption. Archive moves inactive data to a governed store for retention and possible access. Recycle Bin is limited recovery, not a comprehensive backup strategy. Test restoration, including relationships and external IDs.

Deletion must account for cascade behavior, lookup restrictions, sharing recalculation, downstream systems, and derived reports. Use a staged process: identify candidates, freeze or mark, verify holds and dependencies, export when required, delete in controlled batches, and reconcile outcomes.

Data minimization applies at collection: avoid storing sensitive values with no defined purpose. Mask production-derived test data and control who can export it.

> **Field note:** A retention policy is executable only when records can be classified and the deletion or archive job has an owner, evidence, and exception process.

## Summary

Govern data from creation through deletion. Distinguish active storage, backup, archive, and legal hold, and test both controlled disposal and restoration.

## References

- [Salesforce Well-Architected: Reliable](https://architect.salesforce.com/well-architected/trusted/reliable)
