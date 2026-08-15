---
id: common05-06
slug: change-and-automation-governance
title: Change and Automation Governance
summary: Govern ownership, source, review, testing, privileged access, and retirement.
module: security-automation-limits
moduleTitle: Security Layers, Automation Choices, and Shared Platform Limits
track: common
level: advanced
order: 6
objectives: [Inventory automation, Define change gates, Retire obsolete capabilities]
prerequisites: [common01-06, common05-03]
tags: [governance, change-management, automation, ownership]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Well-Architected
    url: https://architect.salesforce.com/well-architected/overview
---

# Change and Automation Governance

Governance makes change safe and explainable without turning delivery into paperwork. Inventory flows, triggers, approvals, scheduled jobs, integrations, packages, owners, business purpose, and critical dependencies.

Every change needs source or an auditable record, peer review proportional to risk, tests, target validation, release owner, and post-deployment checks. Emergency production changes must return to source.

> **Common mistake:** Adding new automation because no one can safely modify the old automation. Duplication increases ambiguity and risk.

Review privileged permissions, inactive processes, bypass mechanisms, package upgrades, failed jobs, and stale documentation. Retire through usage evidence, consumer migration, disablement observation, and controlled removal.

> **Field note:** Governance should shorten diagnosis by making ownership and intended behavior discoverable.

## A practical change path

Suppose an administrator changes a Case routing Flow. The work begins with an observable requirement and affected personas. The owner retrieves or otherwise records the metadata in source, implements in an isolated environment, and tests single, bulk, negative, and permission scenarios. Review checks the Flow's entry conditions, ordering, error paths, limits, and interaction with Apex. CI validates the exact merged metadata against a representative org.

The release record identifies commit, target, approver, activation step, monitoring, and safe-forward response. After deployment, the owner checks routing counts and failed interviews. If an emergency edit is made in production, the exact intended delta is reconciled into source immediately so the next deployment does not erase it.

Governance should scale with risk. A label correction needs less evidence than changing sharing defaults, deleting a field, or installing a package. High-risk changes require separation of duties and explicit business approval. Low-risk changes still need traceability and a repeatable path.

Retirement is equally governed. Before disabling an old Flow, inspect versions, entry paths, dependent subflows, scheduled runs, tests, and operational usage. Disable and observe where possible before deletion. Preserve audit evidence but remove obsolete bypasses and permissions that would otherwise remain hidden attack paths.

## Summary

Effective governance connects inventory, ownership, source, review, evidence, operation, and retirement across Admin and Developer work.

## References

- [Salesforce Well-Architected](https://architect.salesforce.com/well-architected/overview)
