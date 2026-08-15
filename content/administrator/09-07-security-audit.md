---
id: admin-09-07
slug: security-review-and-audit
title: Security Review and Audit
summary: Turn access design into repeatable testing, monitoring, attestation, and incident evidence.
module: security-sharing
moduleTitle: Profiles, Permission Sets, Restriction Rules, Sharing, and Auditing
track: administrator
level: advanced
order: 7
objectives: [Run access attestations, Build negative security tests, Use audit evidence responsibly]
prerequisites: [admin-09-06]
tags: [audit, security-review, monitoring]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Setup Audit Trail
    url: https://help.salesforce.com/s/articleView?id=sf.monitorsetup.htm&type=5
  - title: Health Check
    url: https://help.salesforce.com/s/articleView?id=sf.security_health_check.htm&type=5
---

# Security Review and Audit

A security design is incomplete until it can be tested and periodically re-certified. Reviews should connect business ownership, effective technical access, and evidence of use.

Create representative access tests: named persona, object, field, record, action, and expected allow/deny result. Include private peer records, subordinate records, sensitive fields, export, API, Setup, and restricted records. Negative assertions are essential; confirming that an admin can see data proves little.

> **Field note:** Setup Audit Trail records many configuration changes, but it is not a complete user-activity monitoring solution. Combine evidence sources according to risk and licensed capabilities.

Quarterly attest privileged permission sets, administrators, integration users, connected apps, public groups, sharing rules, queues, and delegated access. Business owners should confirm need; technical owners should explain how access is granted. Remove every grant path during revocation.

Health Check compares selected security settings with a baseline. Treat its score as a prompt for risk review, not a substitute for context. Preserve exported evidence under the organization's retention and privacy rules.

When an incident occurs, freeze or contain narrowly, preserve timestamps and configuration state, identify exposed records and actions, remediate the root grant, and retest. Record lessons as controls or automated checks.

## Summary

Security operations require explainable effective access, negative tests, periodic attestation, and evidence-aware incident handling—not a one-time configuration review.

## References

- https://help.salesforce.com/s/articleView?id=sf.monitorsetup.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.security_health_check.htm&type=5
