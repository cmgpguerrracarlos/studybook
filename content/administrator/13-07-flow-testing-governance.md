---
id: admin-13-07
slug: flow-testing-and-governance
title: Flow Testing and Governance
summary: Version, test, deploy, monitor, and retire automation as maintainable production software.
module: flow-automation
moduleTitle: Flow, Approvals, and Declarative Automation — Patterns, Errors, Limits, and Testing
track: administrator
level: advanced
order: 7
objectives: [Create a Flow test matrix, Govern activation and versions, Review the automation portfolio]
prerequisites: [admin-13-05, admin-13-06]
tags: [flow-tests, governance, deployment]
certifications: [Platform Administrator, Platform App Builder]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Flow Tests
    url: https://help.salesforce.com/s/articleView?id=sf.flow_test.htm&type=5
  - title: Flow Best Practices
    url: https://help.salesforce.com/s/articleView?id=sf.flow_prep_bestpractices.htm&type=5
---

# Flow Testing and Governance

Treat Flow as production software. Give each flow a purpose, owner, description, naming convention, input/output contract, security context, error route, test evidence, and retirement plan.

Create a matrix covering create/update/delete as relevant, entry/no-entry, prior-value transitions, bulk records, nulls, permission differences, missing related data, duplicate submission, limit boundaries, and downstream failure. Use Flow Tests where supported and supplement them with integration and user-acceptance tests.

> **Common mistake:** Activating directly after clicking Debug once. Debug data and administrator context rarely represent production transactions.

Deploy inactive versions, validate dependencies, activate through the release procedure, and retain a known rollback version. Only one active version runs, but callers and subflows require compatibility attention. Remove obsolete drafts and document why inactive versions remain.

Maintain an automation inventory by object and trigger timing. Review overlapping writers, unused flows, error frequency, interview volume, owners, and release-sensitive features. A center of excellence can publish patterns and lightweight review tiers.

## Field practice

Review one object’s automation portfolio as a timeline: before-save Flows, validation, after-save Flows, approvals, async paths, Apex triggers, and scheduled work. Name the owner of every field each automation writes. Add tests for competing transitions and document trigger order where configurable. Deactivate an obsolete draft in a sandbox, run the regression set, and verify no reports or subflows reference it. The inventory should make both execution and retirement decisions explainable.

## Summary

Flow governance applies software discipline: owned contracts, automated and scenario testing, controlled activation, observability, compatibility, and portfolio cleanup.

## References

- https://help.salesforce.com/s/articleView?id=sf.flow_test.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.flow_prep_bestpractices.htm&type=5
