---
id: admin-09-02
slug: permission-set-design
title: Permission Set Design
summary: Build composable permissions around capabilities and personas instead of proliferating profiles.
module: security-sharing
moduleTitle: Profiles, Permission Sets, Restriction Rules, Sharing, and Auditing
track: administrator
level: intermediate
order: 2
objectives: [Design capability permission sets, Assemble permission set groups, Control privileged grants]
prerequisites: [admin-09-01]
tags: [permission-sets, profiles, permission-set-groups]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Permissions and Access Settings
    url: https://help.salesforce.com/s/articleView?id=sf.permissions_about_users_access.htm&type=5
  - title: Permission Set Groups
    url: https://help.salesforce.com/s/articleView?id=sf.perm_set_groups.htm&type=5
---

# Permission Set Design

Use profiles for baseline settings that still require them, and permission sets for functional access. A capability permission set should answer one sentence: “This allows a user to perform X.” Examples include `Case Triage`, `Opportunity Forecasting`, or `Data Export Approver`.

Permission set groups assemble capabilities into personas. Muting can remove selected permissions from a group, but it should not compensate for a poorly bounded source set. Keep sets small enough to review and large enough to represent meaningful work.

> **Field note:** Naming is governance. Include capability, scope, privilege level, and owner in documentation so assignments remain intelligible.

Build a persona matrix with required object CRUD, field access, system permissions, apps, record types, Apex/classes, connected apps, and licenses. Separate privileged capabilities so approval and monitoring are explicit. Avoid cloning large profiles into permission sets; that reproduces hidden excess.

Test both positive and negative cases. A sales representative should complete required tasks and fail prohibited export or setup actions. Review aggregate access because grants combine. Establish owners, approval route, assignment automation, expiry for temporary access, and quarterly certification.

## Field practice

Model a new “Renewal Specialist” persona by listing atomic capabilities before creating metadata. Place renewal object and field access in one capability set, forecasting access in another, and privileged exports in a separately approved set. Assemble the ordinary capabilities in a permission set group and test with a minimal user. Capture Access Granted By for one representative permission, then remove the group and verify that every intended grant disappears without disturbing the user’s baseline profile settings.

## Summary

Composable permission sets make access explainable. Assemble personas from owned capabilities, isolate privilege, and validate effective behavior rather than individual metadata components.

## References

- https://help.salesforce.com/s/articleView?id=sf.permissions_about_users_access.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.perm_set_groups.htm&type=5
