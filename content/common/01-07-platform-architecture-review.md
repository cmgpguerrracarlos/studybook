---
id: common01-07
slug: platform-architecture-review
title: Platform Architecture Review
summary: Evaluate a Salesforce capability across users, data, security, automation, integration, limits, and lifecycle.
module: platform-ecosystem
moduleTitle: Platform Ecosystem, Multitenancy, Metadata, Orgs, and Releases
track: common
level: advanced
order: 7
objectives: [Run a cross-layer architecture review, Identify hidden dependencies, Record decision and operational evidence]
prerequisites: [common01-02, common01-03, common01-06]
tags: [architecture, governance, risk, decision-records]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Well-Architected
    url: https://architect.salesforce.com/well-architected/overview
---

# Platform Architecture Review

An architecture review connects a business capability to platform consequences before implementation hardens assumptions. It should be proportional to risk and produce decisions, not ceremony.

## Review dimensions

Start with users and measurable outcome. Model records, ownership, retention, volume, quality, and migration. Define object, field, record, and privileged-operation access. Assign each business rule to Flow, validation, Apex, or an external system with one owner.

Then examine UI and accessibility, API and event contracts, credentials, failure recovery, governor limits, locking, reporting, audit, release method, rollback or safe-forward plan, and seasonal maintenance.

| Question | Evidence |
|---|---|
| Who may act? | Persona-permission matrix |
| What is authoritative? | Data ownership and integration contract |
| What happens at scale? | Volume model and transaction budget |
| How does it fail? | Error states, retries, and operator runbook |
| How does it change? | Source, tests, deployment, and release owner |

> **Common mistake:** Reviewing only a diagram of components. Architecture also includes data lifecycle, authorization, failure behavior, and people who operate the system.

## Record decisions

Capture context, options, decision, consequences, owner, and review trigger. Prefer a small decision record over a presentation that cannot explain why an alternative was rejected. Mark assumptions requiring validation.

Review again when volume, trust boundary, product release, or ownership changes. Post-incident learning may reveal a missing constraint that belongs in the architecture record and regression suite.

> **Field note:** Every privileged or irreversible operation should have a named authorization rule, audit trail, and recovery path.

## Summary

Review Salesforce solutions across all platform layers and lifecycle stages. Produce explicit ownership, constraints, evidence, and revisit triggers so architecture remains useful after go-live.

## References

- [Salesforce Well-Architected](https://architect.salesforce.com/well-architected/overview)
