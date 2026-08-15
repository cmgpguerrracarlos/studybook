---
id: admin-13-01
slug: automation-selection-framework
title: Automation Selection Framework
summary: Choose the smallest maintainable automation that satisfies timing, interaction, scale, and failure requirements.
module: flow-automation
moduleTitle: Flow, Approvals, and Declarative Automation — Patterns, Errors, Limits, and Testing
track: administrator
level: beginner
order: 1
objectives: [Classify automation requirements, Select a Flow type, Recognize when code is appropriate]
prerequisites: []
tags: [flow, automation, architecture]
certifications: [Platform Administrator, Platform App Builder]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Flow Builder
    url: https://help.salesforce.com/s/articleView?id=sf.flow.htm&type=5
  - title: Well-Architected Automation
    url: https://architect.salesforce.com/well-architected/easy/automated
---

# Automation Selection Framework

Begin with an invariant or outcome, not a tool. Ask when the automation runs, whether a user interacts, what records it touches, expected volume, permission context, latency, rollback, monitoring, and failure behavior.

Use validation rules for clear save-time invariants. Before-save record-triggered Flow is efficient for updating the triggering record. After-save Flow supports related records and actions after persistence. Screen Flow guides users. Scheduled paths and scheduled-triggered Flows handle time-based work. Approvals fit governed submit/approve/reject patterns. Apex is appropriate when complexity, transaction control, performance, or reusable code demands it.

> **Common mistake:** Building multiple automations that independently update the same field. Ownership and execution order become ambiguous.

Create an automation inventory by object and event. Define one owner for each calculated field or transition. Prefer subflows for stable reusable behavior, but keep transaction and version dependencies visible.

Assess bulk behavior and limits before declaring a declarative solution “no code.” Flow runs on the same multitenant platform constraints as Apex.

## Field practice

Take a requirement such as “notify account owners when risk rises” and compare four implementations. Define the triggering data transition, latency, volume, user interaction, security context, retry need, and failure consequence. A validation rule cannot notify; a before-save Flow cannot perform every related action; an after-save Flow may fit; an asynchronous path may be safer for an external call. Record the rejected alternatives and identify the single automation that owns the resulting risk-status transition.

## Summary

Automation choice follows timing, interaction, scale, security, and failure needs. Inventory ownership and minimize competing writers before building.

## References

- https://help.salesforce.com/s/articleView?id=sf.flow.htm&type=5
- https://architect.salesforce.com/well-architected/easy/automated
