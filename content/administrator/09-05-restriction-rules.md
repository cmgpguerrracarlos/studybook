---
id: admin-09-05
slug: restriction-rules-and-scoping
title: Restriction Rules and Scoping
summary: Narrow selected users' record visibility after sharing without misreading the additive model.
module: security-sharing
moduleTitle: Profiles, Permission Sets, Restriction Rules, Sharing, and Auditing
track: administrator
level: advanced
order: 5
objectives: [Explain restriction-rule evaluation, Identify suitable use cases, Test downstream visibility]
prerequisites: [admin-09-04]
tags: [restriction-rules, record-security, scoping]
certifications: [Platform Administrator, Platform App Builder]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Restriction Rules
    url: https://help.salesforce.com/s/articleView?id=sf.security_restriction_rule.htm&type=5
  - title: Sharing and Record Access
    url: https://help.salesforce.com/s/articleView?id=sf.managing_the_sharing_model.htm&type=5
---

# Restriction Rules and Scoping

Most Salesforce access mechanisms grant access. Restriction rules are important because they can narrow records visible to specified users after normal sharing has provided read access, for supported objects and contexts.

A restriction rule has user criteria and record criteria. Use it when a population should see only records matching an attribute—for example, contractors limited to a region—even though broader sharing otherwise exposes more. Confirm object support, edition limits, and feature considerations for the current release.

> **Common mistake:** Treating restriction rules as a universal deny engine. They have supported-object and evaluation constraints and do not replace object or field permissions.

Model the rule as a truth table: matching user/matching record, matching user/nonmatching record, nonmatching user/matching record, and administrative exceptions. Test list views, lookup results, reports, search, related records, automation running in user context, and API clients.

Avoid opaque criteria tied to mutable free-text values. Prefer governed attributes with ownership and data-quality controls. Document business justification, data owner, affected personas, interaction with sharing, exception handling, and a rollback.

Monitor support cases after activation. A correctly restrictive rule can still break a legitimate cross-regional process that requirements overlooked.

## Summary

Restriction rules provide targeted narrowing within a largely additive model. Use them for explicit scoped populations, validate supported surfaces, and test both expected denial and legitimate work.

## References

- https://help.salesforce.com/s/articleView?id=sf.security_restriction_rule.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.managing_the_sharing_model.htm&type=5
