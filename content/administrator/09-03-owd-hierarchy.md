---
id: admin-09-03
slug: organization-wide-defaults-and-hierarchy
title: Organization-Wide Defaults and Role Hierarchy
summary: Establish a restrictive record-access baseline and open managerial visibility deliberately.
module: security-sharing
moduleTitle: Profiles, Permission Sets, Restriction Rules, Sharing, and Auditing
track: administrator
level: intermediate
order: 3
objectives: [Set organization-wide defaults, Model role hierarchy access, Predict recalculation impact]
prerequisites: [admin-09-01]
tags: [owd, role-hierarchy, record-access]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Sharing and Record Access Features
    url: https://help.salesforce.com/s/articleView?id=sf.managing_the_sharing_model.htm&type=5
  - title: Organization-Wide Defaults
    url: https://help.salesforce.com/s/articleView?id=sf.security_sharing_owd_about.htm&type=5
---

# Organization-Wide Defaults and Role Hierarchy

Organization-wide defaults (OWD) establish baseline record access for records a user does not own. Choose the most restrictive baseline that meets universal needs, then open access with explicit mechanisms. OWD never overrides object permissions.

The role hierarchy primarily models record visibility, not the HR org chart. Users above a role generally gain access to records owned by users below, according to object behavior and settings. Place roles according to required visibility and minimize unnecessary branches.

> **Common mistake:** Setting Public Read/Write because sharing design feels complex. The result is silent overexposure that later rules cannot subtract.

Build an access matrix by object and persona: own records, subordinate records, peer records, cross-functional records, and exceptions. Determine whether ownership is human, queue, or automated. For custom objects, understand “Grant Access Using Hierarchies” behavior before relying on it.

Changing OWD or hierarchy can trigger sharing recalculation and affect large volumes. Stage the change, communicate expected behavior, and validate representative users and records. A security change requires negative testing: users who should lose access are as important as those who gain it.

## Summary

OWD is the foundation; hierarchy supplies structured upward visibility. Design from an access matrix and open records intentionally rather than starting permissive.

## References

- https://help.salesforce.com/s/articleView?id=sf.managing_the_sharing_model.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.security_sharing_owd_about.htm&type=5
