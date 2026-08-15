---
id: admin-09-01
slug: layered-access-model
title: The Layered Access Model
summary: Reason from license and authentication through object, field, and record access.
module: security-sharing
moduleTitle: Profiles, Permission Sets, Restriction Rules, Sharing, and Auditing
track: administrator
level: beginner
order: 1
objectives: [Explain each access layer, Diagnose effective access, Apply least privilege]
prerequisites: []
tags: [security, access, least-privilege]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Manage Users and Data Access
    url: https://help.salesforce.com/s/articleView?id=sf.users_manage_access.htm&type=5
  - title: Data Security
    url: https://trailhead.salesforce.com/content/learn/modules/data_security
---

# The Layered Access Model

Effective access is assembled. The user must be licensed and authenticated; system permissions authorize capabilities; object permissions grant CRUD; field permissions grant field visibility/editability; record sharing determines which records are reachable. Restriction rules can further narrow selected record access.

Ask two separate questions: **Can this user perform this kind of operation?** and **On which record?** Object and field permissions answer the first. Organization-wide defaults, role hierarchy, sharing rules, teams, territories, queues, manual sharing, and managed sharing contribute to the second.

> **Common mistake:** Changing sharing rules when the user lacks Read on the object. Sharing cannot grant object permission.

Permissions are additive across profile, permission sets, and groups. To revoke a permission, remove every granting source or use an applicable permission-set-group muting design. Layouts and component visibility do not provide data security.

Diagnose with a named user, object, field, record, and action. Check license, active status, permission grants, field access, then record access. Capture “access granted by” evidence when available. This structured sequence is faster and safer than granting broad access until the error disappears.

## Field practice

Investigate a reported access gap with a fixed worksheet: user, license, object, field, record, requested operation, and timestamp. First confirm object CRUD and field permission, then inspect ownership, organization-wide defaults, hierarchy, sharing rules, teams, and restriction rules. Record the first layer that denies access and the mechanism that grants any comparable working case. This produces a reproducible diagnosis and prevents a broad permission set from masking a narrower sharing or field-security defect.

## Summary

Salesforce security is layered and predominantly additive. Diagnose capability before record visibility and apply controls at the layer matching the requirement.

## References

- https://help.salesforce.com/s/articleView?id=sf.users_manage_access.htm&type=5
- https://trailhead.salesforce.com/content/learn/modules/data_security
