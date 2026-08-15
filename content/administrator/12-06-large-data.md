---
id: admin-12-06
slug: large-data-volume-operations
title: Large Data Volume Operations
summary: Plan selective access, archiving, bulk operations, and monitoring as data volume grows.
module: data-management
moduleTitle: Data Import, Export, Quality, Deduplication, Backup, and Governance
track: administrator
level: advanced
order: 6
objectives: [Recognize volume risks, Design selective operations, Establish archival triggers]
prerequisites: [admin-12-03, admin-12-05]
tags: [large-data-volumes, performance, archiving]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Large Data Volumes
    url: https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/
  - title: Bulk API
    url: https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/
---

# Large Data Volume Operations

Volume changes platform behavior. Queries that were quick with thousands of records can become nonselective, sharing recalculation can lengthen, ownership skew can concentrate work, and synchronous automation can exceed transaction limits.

Estimate current and projected records, daily growth, child counts, attachments/files, sharing rows, and retention. Identify high-volume owners and parent records. Design filters around selective, governed fields and ensure integrations query incrementally rather than scan entire objects.

> **Field note:** Performance is a data-model and access-design concern, not only a developer concern. Ownership and sharing choices can dominate operational cost.

Use bulk-capable tools with controlled batch sizes. Monitor lock errors, retries, partial failures, API consumption, automation duration, and sharing recalculation. Plan archival around business access and compliance: archive data must remain discoverable and restorable according to its service level.

Test at representative scale. A sandbox with a few sample records cannot reveal skew, query selectivity, or batch duration. Coordinate with Salesforce support or architecture guidance for high-risk transformations.

## Field practice

Create a volume forecast by object with current count, daily growth, three-year projection, largest parent-child concentration, dominant owner, sharing-row estimate, and retention boundary. Select one operational query and test its filters with production-like distribution. Then simulate a bulk ownership change at a safe scale while observing locks and sharing work. Use the measured results to set batch size, archive trigger, monitoring threshold, and escalation path rather than waiting for response time to deteriorate in production.

## Summary

Large-data readiness requires volume forecasts, selective access, bulk-safe processes, skew awareness, and an owned archival lifecycle before performance becomes an incident.

## References

- https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/
- https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/
