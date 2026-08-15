---
id: admin-07-04
slug: record-types-and-business-processes
title: Record Types and Business Processes
summary: Use record types for genuine process variation without creating unnecessary configuration branches.
module: object-manager-data-model
moduleTitle: Object Manager, Fields, Relationships, Record Types, and Business Processes
track: administrator
level: intermediate
order: 4
objectives: [Recognize valid record-type use cases, Configure picklist and process variation, Avoid record-type proliferation]
prerequisites: [admin-07-02]
tags: [record-types, business-processes, picklists]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Record Types
    url: https://help.salesforce.com/s/articleView?id=sf.customize_recordtype.htm&type=5
  - title: Business Processes
    url: https://help.salesforce.com/s/articleView?id=sf.customize_recordtype_bp.htm&type=5
---

# Record Types and Business Processes

Record types can assign business processes, control available picklist values, and participate in page-layout assignment. They are appropriate when records of the same object follow materially different processes. They are not a general-purpose category field or a substitute for security.

## Decide whether variation is structural

Create a record type only when at least one governed difference exists: sales/support/lead process, meaningful picklist subset, or distinct layout required by persona and process. If users merely need to filter records, use a field. If they need different access, use permissions and sharing. Every record type multiplies testing across profiles, layouts, automation, defaults, and integrations.

For Opportunity, Lead, and Case, a business process determines the allowed stage, status, or lead-status values. The record type references that process. Profile or permission-set assignments determine which record types users may select, while the profile establishes a default.

> **Common mistake:** Assuming a record type hides records. Users with record access can still access them unless object, field, and sharing controls say otherwise.

## Safe lifecycle

Use stable developer names and never branch automation solely on human-readable labels. Before introducing a type, map profiles, permission sets, layouts, picklists, paths, Flows, Apex, integrations, and reports. Define the default for automated creation where the caller does not specify one.

To retire a record type, stop new use, migrate existing records, update dependencies, remove assignments, then deactivate. Keep an inventory explaining owner and business justification.

## Summary

Record types encode real process differences. Use them sparingly, document every dependent branch, and never confuse presentation variation with access control.

## References

- https://help.salesforce.com/s/articleView?id=sf.customize_recordtype.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.customize_recordtype_bp.htm&type=5
