---
id: admin-06-06
slug: delegated-administration
title: Delegated Administration
summary: Distribute routine administration while preserving least privilege and separation of duties.
module: users-identity
moduleTitle: Company Settings, Licenses, Users, Authentication, and Identity
track: administrator
level: advanced
order: 6
objectives: [Scope delegated administration, Protect privileged permissions, Build auditable support procedures]
prerequisites: [admin-06-03, admin-06-04]
tags: [delegated-admin, least-privilege, audit]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Delegated Administration
    url: https://help.salesforce.com/s/articleView?id=sf.admin_delegate.htm&type=5
  - title: Manage Users and Data Access
    url: https://help.salesforce.com/s/articleView?id=sf.users_manage_access.htm&type=5
---

# Delegated Administration

Central administrators should not become a bottleneck for every password reset or team assignment. Delegated administration assigns carefully bounded duties to trusted users without granting broad Setup authority.

## Define a boundary

A delegated administrator can be scoped to particular roles and subordinates, custom objects, and selected permission sets or groups, depending on feature configuration. Translate a support responsibility into exact actions: which users may be managed, which access packages may be assigned, and which objects may be configured. Avoid vague roles such as “regional admin” without a documented permission boundary.

High-impact permissions such as Modify All Data, Manage Users, Customize Application, View All Data, and broad data export need special scrutiny. Separate identity recovery, access approval, configuration deployment, and audit review where staffing allows.

> **Common mistake:** Granting a full administrator profile because delegated support is inconvenient. Convenience is not a substitute for an explicit control design.

## Operate the model

Create a runbook for each delegated task. Include requester verification, required approval, exact Setup path, expected evidence, and escalation criteria. Test with a representative delegated user, including negative cases outside the allowed scope.

Review membership and usage quarterly. A delegation that was appropriate during a migration may become permanent excess access. Setup Audit Trail, login history, access summaries, and ticket evidence together answer who changed what, under whose approval, and with what result.

Use named accounts only. Shared administrative logins defeat attribution and complicate MFA. Time-bound elevated access, where the organization can support it, is safer than standing privilege.

## Summary

Delegation is successful when support work moves closer to the business while scope, evidence, and escalation remain explicit.

## References

- https://help.salesforce.com/s/articleView?id=sf.admin_delegate.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.users_manage_access.htm&type=5
