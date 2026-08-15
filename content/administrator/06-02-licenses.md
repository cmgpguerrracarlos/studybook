---
id: admin-06-02
slug: licenses-and-feature-entitlements
title: Licenses and Feature Entitlements
summary: Understand how editions, user licenses, permission set licenses, and feature licenses constrain access.
module: users-identity
moduleTitle: Company Settings, Licenses, Users, Authentication, and Identity
track: administrator
level: beginner
order: 2
objectives: [Explain the license hierarchy, Diagnose entitlement failures, Allocate licenses deliberately]
prerequisites: [admin-06-01]
tags: [licenses, entitlements, permissions]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Permission Set Licenses
    url: https://help.salesforce.com/s/articleView?id=sf.users_permissionset_licenses_about.htm&type=5
  - title: User Licenses
    url: https://help.salesforce.com/s/articleView?id=sf.users_license_types_available.htm&type=5
---

# Licenses and Feature Entitlements

Salesforce access begins with entitlement. The edition enables an org-level feature set; a **user license** establishes the maximum functionality a user can receive; permission set licenses and feature licenses unlock narrower capabilities; profiles and permission sets then grant access within those boundaries. A permission cannot override a missing entitlement.

## Think in layers

When an assignment fails, diagnose from outside inward:

1. Is the feature available in the org's edition and enabled?
2. Does the user license support the required objects or capability?
3. Is a permission set license or package license required and available?
4. Does the permission set grant the relevant system, object, field, Apex, or app access?
5. Does record sharing expose the particular record?

This sequence prevents administrators from repeatedly modifying permissions when the real issue is licensing. A Salesforce Platform user, for example, does not become a full Salesforce user because a permission set mentions a restricted standard object.

> **Common mistake:** Treating a permission set license as permission. It expands what may be granted; the corresponding permission set still has to grant the capability.

## Allocation as governance

Maintain a persona-to-license matrix. For each job function, list required user license, optional entitlements, permission set groups, and approver. Review inactive assignments and scarce add-on licenses monthly. Before deactivating or changing a user license, identify owned records, scheduled work, integrations, and package assignments.

License counts in Company Information are operational signals. Alert before capacity reaches zero, but do not buy capacity to compensate for weak offboarding. A clean joiner-mover-leaver process reclaims licenses and reduces residual access.

## Summary

Licenses define capability ceilings; permissions define the allowed subset. Troubleshoot in that order and manage entitlements as a finite, auditable resource.

## References

- https://help.salesforce.com/s/articleView?id=sf.users_permissionset_licenses_about.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.users_license_types_available.htm&type=5
