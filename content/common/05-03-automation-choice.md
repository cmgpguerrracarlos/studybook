---
id: common05-03
slug: choosing-salesforce-automation
title: Choosing Salesforce Automation
summary: Select validation, Flow, Apex, approvals, and async tools from behavior and ownership.
module: security-automation-limits
moduleTitle: Security Layers, Automation Choices, and Shared Platform Limits
track: common
level: intermediate
order: 3
objectives: [Compare automation tools, Assign one owner per invariant, Choose transaction boundaries]
prerequisites: [common02-07]
tags: [flow, apex, validation, automation]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Automation
    url: https://architect.salesforce.com/decision-guides/trigger-automation
---

# Choosing Salesforce Automation

Use validation rules for local invalid states, record-triggered Flow for transparent record orchestration, screen Flow for guided interaction, approvals for governed decisions, Apex for complex algorithms and transaction control, and async tools for durable later work.

Choose from volume, latency, atomicity, error recovery, security, maintainers, and testability. One business invariant should have one authoritative implementation.

> **Common mistake:** Letting Flow and Apex update the same field independently. Final behavior then depends on execution order.

Bulk test every record-driven automation. Define recursion prevention, failure message, retry, monitoring, and bypass governance. A bypass without audit becomes a security hole.

> **Field note:** Prefer the simplest tool that expresses the complete requirement, including failure and scale.

## Decision example: escalating a Case

Assume a Case should become High priority when a premium customer's outage is reported, then notify an external incident system. A validation rule can require an outage category before escalation. A before-save record-triggered Flow can set Priority efficiently because the update concerns the triggering record. A service-oriented Apex action may calculate a complex entitlement score if the policy needs reusable algorithms or sophisticated tests. A queueable job performs the external callout after the Case transaction succeeds.

Putting all behavior into one after-save Flow may appear simpler, but it mixes field derivation, cross-record policy, and an unreliable external boundary. Putting all behavior into Apex may make a transparent admin-owned rule harder to maintain. The right split gives each tool one clear responsibility and preserves one authoritative owner for Priority.

Compare tools using a written matrix:

| Concern | Prefer |
|---|---|
| Reject one invalid record state | Validation rule |
| Fast update to the triggering record | Before-save Flow |
| Guided multi-step user input | Screen Flow |
| Complex reusable transaction policy | Apex service |
| Delayed or callout work | Async Flow path or Queueable, by contract |

Test the combined transaction, not each tool alone. Include bulk imports, repeated updates, missing configuration, minimal permissions, and external failure. Record which layer surfaces the error and which operator resolves terminal work.

## Summary

Automation choice is an architecture decision. Match tools to semantics, ownership, volume, transaction boundaries, and operations.

## References

- [Record-Triggered Automation Decision Guide](https://architect.salesforce.com/decision-guides/trigger-automation)
