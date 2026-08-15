---
id: admin-07-07
slug: data-model-review-workshop
title: Data Model Review Workshop
summary: Review a proposed model against lifecycle, scale, security, automation, and reporting requirements.
module: object-manager-data-model
moduleTitle: Object Manager, Fields, Relationships, Record Types, and Business Processes
track: administrator
level: advanced
order: 7
objectives: [Facilitate a model review, Test representative scenarios, Produce actionable design decisions]
prerequisites: [admin-07-06]
tags: [architecture, review, data-model]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Schema Builder
    url: https://help.salesforce.com/s/articleView?id=sf.schema_builder.htm&type=5
  - title: Data Modeling
    url: https://trailhead.salesforce.com/content/learn/modules/data_modeling
---

# Data Model Review Workshop

A model review is a structured challenge, not a diagram presentation. Bring business owners, administrators, developers, reporting consumers, integration owners, and security stakeholders. Give them a concise data dictionary and representative scenarios before the meeting.

## Walk the lifecycle

Choose a concrete record and trace creation, enrichment, assignment, approval, reporting, correction, merge, archival, and deletion. For each step ask who owns the record, who can see each sensitive field, which automation runs, what volume is expected, and which system is authoritative.

Review object boundaries, relationship cardinality, cascade behavior, requiredness, unique/external identifiers, record types, picklist governance, history requirements, and retention. Examine worst cases, not only the happy path: a parent with thousands of children, a user leaving, duplicate external messages, partial data loads, or a newly restricted field.

> **Field note:** A schema is not approved until both operational transactions and analytical questions work. Include sample reports in the review.

## Decision output

Capture decisions and unresolved risks with owners and dates. The artifact should include:

- ERD with cardinality and ownership.
- Data dictionary with classification and source of truth.
- Volume and growth assumptions.
- Security and sharing outline.
- Automation and integration touchpoints.
- Migration, reconciliation, and rollback approach.
- Known tradeoffs and rejected alternatives.

Prototype the highest-risk assumption in a sandbox. Configuration is cheaper to change before production data and consumers accumulate.

## Summary

An effective review validates the model through real lifecycles, failure cases, access needs, scale, and reporting. The result is an auditable set of decisions rather than a visually pleasing diagram alone.

## References

- https://help.salesforce.com/s/articleView?id=sf.schema_builder.htm&type=5
- https://trailhead.salesforce.com/content/learn/modules/data_modeling
