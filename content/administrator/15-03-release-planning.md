---
id: admin-15-03
slug: release-planning-and-change-control
title: Release Planning and Change Control
summary: Classify changes, assemble releases, coordinate dependencies, and communicate operational impact.
module: deployment-governance
moduleTitle: Sandboxes, Deployment, Release Management, Monitoring, and Governance
track: administrator
level: intermediate
order: 3
objectives: [Classify change risk, Build a release checklist, Define approval and rollback]
prerequisites: [admin-15-02]
tags: [release-management, change-control, rollback]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Deployment Best Practices
    url: https://help.salesforce.com/s/articleView?id=sf.deploy_best_practices.htm&type=5
  - title: Well-Architected Adaptable
    url: https://architect.salesforce.com/well-architected/adaptable
---

# Release Planning and Change Control

Classify changes by blast radius, reversibility, data transformation, security impact, downtime, dependency, and user behavior. A label change is low risk until an integration parses that label; risk depends on context.

A release record should include purpose, owner, components, dependencies, data steps, security review, test evidence, approvals, deployment order, validation, rollback, communications, and observation period. Assign a release commander for high-impact changes.

> **Common mistake:** Treating rollback as “undo deployment.” Data migrations, outbound messages, emails, and user actions may be irreversible.

Freeze or coordinate overlapping work before cutover. Validate in the closest representative environment. Communicate in user-task language: what changes, when, expected interruption, new action, and support route.

After deployment, execute smoke tests as representative users, reconcile data, monitor errors and integrations, and capture deviations. Close only after success criteria and rollback window are resolved.

## Field practice

Prepare a cutover sheet for a high-impact routing change with timestamps, operator, approver, prerequisite checks, deployment components, data/configuration steps, activation, smoke tests, monitoring links, stop conditions, rollback actions, and communication owner. Rehearse it in the staging environment and measure duration. During production execution, mark actual times and deviations rather than relying on chat history. Keep the observation window open until queue distribution and error rates meet the defined acceptance thresholds.

## Summary

Release control makes change intentional and observable. Risk classification, dependency order, evidence, realistic rollback, and post-release verification protect continuity.

## References

- https://help.salesforce.com/s/articleView?id=sf.deploy_best_practices.htm&type=5
- https://architect.salesforce.com/well-architected/adaptable
