---
id: admin-13-05
slug: approvals-and-governed-decisions
title: Approvals and Governed Decisions
summary: Model submission, approver selection, locking, delegated approval, recall, and audit evidence.
module: flow-automation
moduleTitle: Flow, Approvals, and Declarative Automation — Patterns, Errors, Limits, and Testing
track: administrator
level: intermediate
order: 5
objectives: [Define an approval contract, Configure approver routing, Handle exceptions and reassignment]
prerequisites: [admin-13-01]
tags: [approvals, governance, audit]
certifications: [Platform Administrator, Platform App Builder]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Approval Processes
    url: https://help.salesforce.com/s/articleView?id=sf.approvals_overview.htm&type=5
  - title: Flow Approval Processes
    url: https://help.salesforce.com/s/articleView?id=sf.flow_approval_process.htm&type=5
---

# Approvals and Governed Decisions

An approval process needs a decision contract: eligible records, submitter, approver derivation, evidence, allowed edits, escalation, delegation, recall, final actions, rejection actions, and audit retention.

Choose approvers from stable responsibility, such as manager, queue, role, or governed field. Provide fallback when the person is inactive or absent. Record locking can preserve review integrity but may also block integrations or urgent corrections; define controlled unlock and resubmission.

> **Common mistake:** Sending an approval to a named employee embedded in configuration. Personnel changes turn business continuity into an emergency deployment.

Use entry criteria that prevent ambiguous submissions. Validate required evidence before submission, not after the approver receives an incomplete request. Notifications should identify the decision and link to context without exposing sensitive values unnecessarily.

Test approve, reject, recall, resubmit, reassignment, delegated approver, inactive approver, bulk submissions, and downstream-action failure. Report pending age and orphaned requests. Review Winter '26 feature behavior before choosing between available approval architectures.

## Field practice

Configure a discount approval scenario using responsibility-based routing. Submit a valid request, reject it with comments, revise and resubmit, recall a pending request, and route another while the primary approver is inactive. Verify record locking, permitted corrections, final actions, email content, history, and aging reports. Deliberately fail a downstream action after approval and confirm the business can detect and repair it. This reveals whether approval state and operational completion have been incorrectly treated as identical.

## Summary

Approvals are governed state transitions. Stable routing, complete evidence, explicit locking, exception handling, and aging monitoring make them trustworthy.

## References

- https://help.salesforce.com/s/articleView?id=sf.approvals_overview.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.flow_approval_process.htm&type=5
