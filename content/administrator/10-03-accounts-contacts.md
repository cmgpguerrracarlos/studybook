---
id: admin-10-03
slug: accounts-contacts-and-relationships
title: Accounts, Contacts, and Relationships
summary: Maintain a trustworthy customer model across organizations, people, hierarchies, and relationship roles.
module: sales-cloud
moduleTitle: Sales Cloud — Leads, Accounts, Contacts, Opportunities, Campaigns, and Forecasting
track: administrator
level: intermediate
order: 3
objectives: [Define account ownership, Model contact relationships, Govern hierarchies and duplicates]
prerequisites: [admin-10-02]
tags: [accounts, contacts, relationships]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Accounts and Contacts
    url: https://help.salesforce.com/s/articleView?id=sf.account_contact_relationships.htm&type=5
  - title: Account Hierarchies
    url: https://help.salesforce.com/s/articleView?id=sf.accounts_hierarchy.htm&type=5
---

# Accounts, Contacts, and Relationships

Accounts and Contacts become the long-lived customer record after individual sales events end. Define whether account ownership represents commercial responsibility, service responsibility, or data stewardship; mixing meanings creates sharing and reporting confusion.

Account hierarchies express parent-child corporate relationships but do not automatically implement every desired rollup or sharing rule. Model legal entities, branches, and ultimate parents consistently. Establish who may modify hierarchy links and how corporate changes are verified.

Contacts usually have a direct account, while Contacts to Multiple Accounts can represent additional relationships and roles. Use role and active dates to preserve context rather than duplicating the person.

> **Common mistake:** Creating a new Account whenever naming differs slightly. Normalize key identifiers and use matching and duplicate rules before fragmentation becomes entrenched.

Define minimum trusted fields, external identifiers, merge permissions, survivorship rules, and stewardship queues. Test record ownership transfer, account merge, contact movement, inactive relationships, and downstream integrations. Account teams can grant record-specific collaboration; they should have defined team roles and access levels.

## Field practice

Run an identity workshop on three realistic customer records: a renamed legal entity, a subsidiary sharing a brand, and one person related to two Accounts. Choose stable external identifiers, define parent hierarchy, set the primary Contact relationship, and preserve secondary roles with start/end dates. Simulate a merge and record which owner, address, consent value, integration key, team membership, and activity history survive. The resulting survivorship matrix becomes the steward’s operational decision guide.

## Summary

Customer data needs durable identity, governed hierarchy, explicit relationships, and merge stewardship. Ownership semantics must be clear before sharing and automation are built around them.

## References

- https://help.salesforce.com/s/articleView?id=sf.account_contact_relationships.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.accounts_hierarchy.htm&type=5
