---
id: admin-07-05
slug: schema-security-and-classification
title: Schema Security and Classification
summary: Integrate field-level security, data classification, encryption decisions, and retention into schema design.
module: object-manager-data-model
moduleTitle: Object Manager, Fields, Relationships, Record Types, and Business Processes
track: administrator
level: advanced
order: 5
objectives: [Classify sensitive fields, Design field access separately from layouts, Connect retention to schema]
prerequisites: [admin-07-03]
tags: [field-security, classification, compliance]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Field-Level Security
    url: https://help.salesforce.com/s/articleView?id=sf.admin_fls.htm&type=5
  - title: Data Classification
    url: https://help.salesforce.com/s/articleView?id=sf.customize_data_classification.htm&type=5
---

# Schema Security and Classification

Security starts during field design. Once sensitive data is collected, it can spread to reports, exports, sandboxes, integrations, logs, and AI grounding. The lowest-risk field is one the organization does not need to store.

## Classify before access

For each field record data owner, sensitivity, compliance category, source, retention, and users who require read or edit. Salesforce data classification metadata helps document sensitivity and compliance intent, but it does not enforce access by itself.

Field-level security controls visibility across standard UI, reports, and many platform surfaces. A page layout only removes a field from that layout; it is not a security control. Grant object and field access through permission sets aligned to job capabilities, then test effective access for representative users.

> **Field note:** “Users cannot see it on the page” is not evidence of protection. Verify field permission, API access, reports, exports, and integrations.

Encryption may satisfy specific threat or compliance requirements, but it affects search, filters, formulas, and integrations depending on the feature and configuration. Establish requirements and test downstream behavior before enabling it. Do not store secrets such as passwords or private keys in ordinary text fields.

Retention should distinguish operational need from indefinite accumulation. Define when records or fields are archived, anonymized, or deleted; legal holds and audit requirements may override the normal schedule. Sandbox seeding and support access must respect the same classification.

## Summary

Classification, least-privilege field access, purposeful collection, and retention are one design problem. Layouts improve usability; they do not secure data.

## References

- https://help.salesforce.com/s/articleView?id=sf.admin_fls.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.customize_data_classification.htm&type=5
