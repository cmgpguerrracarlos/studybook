---
id: admin-09-04
slug: sharing-rules-teams-and-queues
title: Sharing Rules, Teams, and Queues
summary: Open record access with maintainable rules, collaborative teams, territories, and work queues.
module: security-sharing
moduleTitle: Profiles, Permission Sets, Restriction Rules, Sharing, and Auditing
track: administrator
level: intermediate
order: 4
objectives: [Select a sharing mechanism, Design public groups, Distinguish access from ownership]
prerequisites: [admin-09-03]
tags: [sharing-rules, teams, queues, public-groups]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Sharing Rules
    url: https://help.salesforce.com/s/articleView?id=sf.security_sharing_rules.htm&type=5
  - title: Queues
    url: https://help.salesforce.com/s/articleView?id=sf.queues_overview.htm&type=5
---

# Sharing Rules, Teams, and Queues

Sharing rules create systematic exceptions to restrictive defaults. Owner-based rules share records owned by one group with another. Criteria-based rules use record values. Both open access; neither restricts previously granted access.

Public groups make recipients maintainable. Design them around durable business populations, document nested membership, and watch external-user inclusion. Teams fit record-specific collaboration on supported objects. Queues hold ownership of work awaiting a member; membership and record visibility must be designed together.

> **Field note:** Access and ownership are different. A sharing rule exposes records; a queue can own records; a team expresses collaboration on particular records.

Choose the simplest mechanism matching the rule. Stable cross-functional access often belongs in a sharing rule. A temporary one-off collaboration may use manual sharing, though it is harder to govern. Geographic account coverage may belong in Enterprise Territory Management rather than a large role hierarchy.

For every rule document source population, target population, access level, object, rationale, owner, and retirement condition. Test overlapping mechanisms because effective access takes the highest grant. Assess recalculation for high-volume changes.

## Field practice

For a regional support scenario, keep Case organization-wide defaults Private and create a public group for the escalation team. Add a criteria-based sharing rule that opens only Cases whose Escalation_Level__c is “Executive,” with read-only access unless edit is required. Test an ordinary owner, escalation member, nested-group member, and unrelated user. Then remove the record from the criteria and confirm recalculation withdraws the exceptional grant while ownership and queue access continue to behave as designed.

## Summary

Use sharing rules for repeatable exceptions, groups for maintainable recipients, teams for record collaboration, and queues for shared ownership. Keep every grant explainable.

## References

- https://help.salesforce.com/s/articleView?id=sf.security_sharing_rules.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.queues_overview.htm&type=5
