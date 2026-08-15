---
id: common03-04
slug: record-types-and-business-variation
title: Record Types and Business Variation
summary: Use record types for meaningful process and value variation without fragmenting the data model.
module: data-modeling
moduleTitle: Data Modeling, Relationships, Schema Design, and Data Integrity
track: common
level: intermediate
order: 4
objectives: [Explain record type behavior, Separate presentation from process variation, Control record type access]
prerequisites: [common03-03]
tags: [record-types, picklists, processes, layouts]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Record Types
    url: https://help.salesforce.com/s/articleView?id=platform.customize_recordtype.htm&type=5
---

# Record Types and Business Variation

Record types can assign different business processes, picklist values, and page layout mappings to records on one object. They are useful when variants share identity and reporting but need controlled process differences.

Use a record type for stable categories such as distinct sales processes. Do not create one only to hide fields; Dynamic Forms, page assignments, permissions, and conditional visibility may solve presentation needs with less data fragmentation.

> **Common mistake:** Creating record types for every department. Department ownership can change while the record's business category remains the same.

Users need access to a record type and an appropriate default. Profiles and permission sets influence availability according to platform behavior. Automation and integrations should use DeveloperName or mapped metadata rather than labels, which can be translated or changed.

Adding a record type affects creation flows, defaults, reports, assignment, Apex tests, integrations, and data migration. Define behavior for records with the existing type and for users lacking access.

Picklist values can differ by record type. Maintain one semantic meaning for a value across the object; do not reuse the same label for incompatible states.

> **Field note:** If variants require different ownership, lifecycle, security, and relationships, they may be different objects rather than record types.

## Summary

Record types model stable process variation on one object. Use them deliberately, secure access, reference stable developer names, and evaluate every creation and automation path.

## References

- [Record Types](https://help.salesforce.com/s/articleView?id=platform.customize_recordtype.htm&type=5)
