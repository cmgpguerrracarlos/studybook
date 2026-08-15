---
id: admin-09-06
slug: field-system-and-export-security
title: Field, System, and Export Security
summary: Protect sensitive capabilities and data beyond ordinary record sharing.
module: security-sharing
moduleTitle: Profiles, Permission Sets, Restriction Rules, Sharing, and Auditing
track: administrator
level: advanced
order: 6
objectives: [Control sensitive fields, Isolate high-impact system permissions, Govern data export]
prerequisites: [admin-09-02, admin-09-05]
tags: [field-security, system-permissions, export]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Field-Level Security
    url: https://help.salesforce.com/s/articleView?id=sf.admin_fls.htm&type=5
  - title: User Permissions
    url: https://help.salesforce.com/s/articleView?id=sf.permissions_user_permissions.htm&type=5
---

# Field, System, and Export Security

Record access is only one dimension. Field-level security protects sensitive attributes, while system permissions can authorize broad actions such as API use, setup access, data export, or bypassing ordinary record restrictions.

Classify high-impact permissions and keep them in dedicated permission sets. `View All Data` and `Modify All Data` have organization-wide consequences; object-level View All and Modify All also bypass record sharing for that object. Granting export capability can turn read access into bulk exfiltration risk.

> **Common mistake:** Giving a reporting user View All Data when the requirement is a specific reporting dataset. Redesign sharing or reporting access narrowly.

For fields, grant read/edit from job needs. Test reports, list views, search, API, and automation contexts. Formula fields can reveal information derived from fields the user cannot otherwise access, so review sensitive derivations. Shield or encryption features require separate design and licensing analysis.

Govern export with approved users, purpose, destination, retention, and incident procedure. Monitor privileged assignments and remove temporary access promptly. Use dedicated integration permissions rather than broad human administrator profiles.

## Field practice

Audit a data-export persona by cloning no profiles and granting no broad administrator permissions. Start with a report folder and the exact object/field reads needed for the approved dataset, then add export capability in a dedicated, monitored permission set. Test that encrypted or classified fields remain absent and that records outside the sharing model do not appear. Record the approver, destination, retention date, and revocation time so the transfer is both least-privilege and operationally accountable.

## Summary

Protect capabilities as carefully as records. Isolate high-impact permissions, validate field exposure across channels, and treat export as a governed data transfer.

## References

- https://help.salesforce.com/s/articleView?id=sf.admin_fls.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.permissions_user_permissions.htm&type=5
