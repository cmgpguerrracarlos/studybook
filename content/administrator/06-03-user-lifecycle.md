---
id: admin-06-03
slug: user-lifecycle-management
title: User Lifecycle Management
summary: Design controlled onboarding, role changes, freezing, deactivation, and ownership transfer.
module: users-identity
moduleTitle: Company Settings, Licenses, Users, Authentication, and Identity
track: administrator
level: intermediate
order: 3
objectives: [Create a joiner-mover-leaver process, Distinguish freeze from deactivate, Preserve record and automation continuity]
prerequisites: [admin-06-02]
tags: [users, onboarding, offboarding, governance]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Manage Users
    url: https://help.salesforce.com/s/articleView?id=sf.users_mgmt_overview.htm&type=5
  - title: Deactivate Users
    url: https://help.salesforce.com/s/articleView?id=sf.users_deactivate.htm&type=5
---

# User Lifecycle Management

A user record connects identity, license, permissions, record ownership, collaboration, and automation. Treat creation and deactivation as controlled business processes rather than isolated Setup clicks.

## Joiners and movers

Onboarding starts from an approved persona. Create the user with the least-capable appropriate license, baseline profile, role only when hierarchy access requires it, and permission set groups aligned to duties. Verify email, locale, time zone, manager, delegated approver, queues, public groups, and package licenses. A test-as-user session or access summary is more reliable than assuming the assignment list produces the intended result.

For a mover, calculate the delta. Remove obsolete permission sets and group memberships before granting the new persona. Additive-only changes create privilege accumulation. Record an effective date and require owners for exceptional access.

## Leavers

Freezing blocks login quickly but does not release the user license. Deactivation releases the license, but Salesforce can prevent it while the user is tied to certain scheduled jobs, workflow email alerts, default owners, or integrations. Inventory these dependencies, transfer records through an appropriate bulk process, reassign queue and approval responsibilities, then deactivate.

> **Field note:** Never repurpose a former employee's user record for a replacement. User identity and audit history must remain attributable to the original person.

An integration should use a dedicated least-privilege integration user, not an employee identity. Human offboarding must not break nightly jobs.

## Evidence

Keep the request, approvals, applied persona, exceptional grants, verification result, and completion timestamps. Periodic access reviews should reconcile HR status, active Salesforce users, licenses, and privileged permissions.

## Summary

Lifecycle management protects both access and operational continuity. Standard personas, explicit removal, dependency checks, and evidence turn user administration into a repeatable control.

## References

- https://help.salesforce.com/s/articleView?id=sf.users_mgmt_overview.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.users_deactivate.htm&type=5
