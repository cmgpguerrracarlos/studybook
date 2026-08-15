---
id: admin-06-07
slug: identity-operations-and-audit
title: Identity Operations and Audit
summary: Run access reviews, investigate login incidents, and measure identity-control health.
module: users-identity
moduleTitle: Company Settings, Licenses, Users, Authentication, and Identity
track: administrator
level: advanced
order: 7
objectives: [Design periodic access reviews, Correlate identity evidence, Define meaningful identity metrics]
prerequisites: [admin-06-05, admin-06-06]
tags: [identity, audit, monitoring, operations]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Login History
    url: https://help.salesforce.com/s/articleView?id=sf.users_login_history.htm&type=5
  - title: Setup Audit Trail
    url: https://help.salesforce.com/s/articleView?id=sf.monitorsetup.htm&type=5
---

# Identity Operations and Audit

Identity controls degrade without maintenance. People change jobs, temporary grants remain assigned, applications stop being used, and certificates approach expiry. An administrator needs an operating cycle, not only initial configuration.

## Review cycle

Monthly, reconcile active Salesforce users with the authoritative workforce source, inspect dormant accounts, reclaim scarce licenses, review failed logins, and verify upcoming certificate expirations. Quarterly, have business owners attest persona assignments and privileged access. Include permission set groups, package licenses, queues, public groups, delegated administration, connected apps, and API users—not just profiles.

Use access summaries to explain effective access. Effective permission is the union of grants, constrained by license and record visibility; looking at one permission set in isolation is insufficient. For sensitive access, capture “Access Granted By” evidence and remove every granting path when revoking.

> **Field note:** A low number of failed logins is not automatically healthy. It may indicate unused accounts or missing monitoring; interpret metrics with business context.

## Incident workflow

For a suspicious login, preserve timestamps, username, source IP, login type, client, and status. Freeze the user when rapid containment is needed, revoke sessions or tokens as appropriate, investigate connected apps and recent configuration changes, and coordinate credential recovery. Avoid deleting evidence or broadly changing org policy mid-investigation.

Useful metrics include inactive-user backlog, privileged accounts without current approval, time to deactivate a leaver, orphaned integration users, unused OAuth grants, MFA recovery frequency, and certificates within the warning window. Assign an owner and threshold to each metric.

## Summary

Identity operations connect lifecycle, entitlement, authentication, and audit. Regular reconciliation and evidence-based incident response keep the configured model aligned with reality.

## References

- https://help.salesforce.com/s/articleView?id=sf.users_login_history.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.monitorsetup.htm&type=5
