---
id: common05-02
slug: record-access-and-sharing
title: Record Access and Sharing
summary: Design ownership and sharing from restrictive defaults to explainable access grants.
module: security-automation-limits
moduleTitle: Security Layers, Automation Choices, and Shared Platform Limits
track: common
level: intermediate
order: 2
objectives: [Explain sharing mechanisms, Model ownership, Diagnose unexpected access]
prerequisites: [common05-01]
tags: [sharing, ownership, roles, record-access]
certifications: [Platform Administrator, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Record-Level Security
    url: https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records
---

# Record Access and Sharing

Organization-wide defaults establish baseline record access. Ownership and role hierarchy can open access upward; sharing rules open defined groups; teams and manual sharing handle supported collaboration.

Design from personas and business relationships, not the organizational chart alone. Public read/write is simple but may violate customer confidentiality. Private is safer but requires complete sharing paths.

> **Common mistake:** Adding broad sharing rules until one user can see a record. Diagnose object permission, ownership, hierarchy, rule, team, territory, and Apex sharing systematically.

Transfers, group changes, and large recalculations can affect performance. Apex-managed sharing needs stable reasons and must account for owner-change behavior.

> **Field note:** Keep an access matrix with example records and automated persona tests.

## Scenario: private enterprise opportunities

Consider Opportunities with a Private organization-wide default. The owner and users above that owner in the role hierarchy receive access according to configuration. A criteria-based sharing rule grants Read Only access to a regional deal-desk group when `Review_Required__c` is true. Opportunity Teams grant named collaborators the access their role requires. This design is more explainable than one broad rule granting all sales users access.

Now test lifecycle changes. When ownership transfers, team and manual shares may behave differently. When the review flag becomes false, criteria-based access should be removed after recalculation. A user who retains access may have another path through hierarchy, territory, team, or an account-related feature. Use the platform's sharing explanation tools where supported and trace every grant rather than guessing.

Choose role hierarchy for management visibility, sharing rules for predictable categories, teams for record-specific collaboration, and Apex-managed sharing only when declarative relationships cannot express the requirement. Apex sharing code must run in bulk, use a defined row cause where supported, and remove obsolete grants. It should never grant access based on an unvalidated client instruction.

Sharing design also has scale consequences. Moving many users between groups or changing ownership of high-volume records can trigger recalculation and locking. Plan large changes in controlled windows, measure their effect, and maintain a recovery plan.

## Summary

Start restrictive and grant record access through explainable mechanisms. Model ownership, collaboration, recalculation, and revocation together.

## References

- [Control Access to Records](https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_records)
