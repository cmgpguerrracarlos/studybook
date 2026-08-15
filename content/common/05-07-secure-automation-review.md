---
id: common05-07
slug: secure-automation-review
title: Secure Automation Review
summary: Review access, automation, limits, failures, and audit evidence as one platform transaction.
module: security-automation-limits
moduleTitle: Security Layers, Automation Choices, and Shared Platform Limits
track: common
level: advanced
order: 7
objectives: [Review end-to-end authorization, Budget transaction resources, Define failure recovery and audit]
prerequisites: [common05-02, common05-04, common05-05, common05-06]
tags: [security-review, automation, limits, audit]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Well-Architected Trusted
    url: https://architect.salesforce.com/well-architected/trusted/overview
---

# Secure Automation Review

Review one critical transaction from actor to outcome. Identify entry points, object and field permissions, sharing, privileged steps, record changes, synchronous automation, async work, integrations, limits, logs, and recovery.

Test allowed and denied personas, single and bulk inputs, duplicates, stale data, validation failure, lock contention, remote failure, and retry. Assert no unauthorized partial changes.

> **Common mistake:** Reviewing security and performance separately. Permission filters, sharing recalculation, and automation volume interact inside the same transaction.

Record maximum input, query and DML shape, expected latency, external side effects, idempotency key, error owner, audit fields, and seasonal review trigger. High-impact or irreversible actions need confirmation and separation of duties.

> **Field note:** A safe automation has a small authority envelope, bounded resource envelope, and visible failure state.

## Review exercise: bulk account reassignment

An operations team wants a screen action that reassigns Accounts and related open Cases. First define authority: which users may initiate, which Accounts they may select, whether they may assign to every target owner, and which protected fields they can read. Component visibility is insufficient; the server operation enforces every rule.

Next define the transaction envelope. Updating hundreds of Accounts may recalculate sharing and lock parents while Case updates invoke their own automation. A synchronous all-or-none transaction offers immediate atomicity but may exceed latency or resource budgets. A staged async job can process bounded groups and report partial outcomes, but users must understand that submission is not completion. The design choice follows the business requirement for atomicity and recovery.

Give the request a durable ID. Store initiator, approved scope, requested target, counts, sanitized errors, job identifiers, and final status. Repeated submission with the same request ID must not reassign records twice. Terminal failures need an operator queue and safe retry that rechecks current ownership.

Test authorized and unauthorized records in one request, ownership changes during processing, validation failure, lock contention, async capacity exhaustion, and a duplicate request. Review logs for sensitive data and ensure rejected records remain unchanged. This scenario joins security, sharing, automation, limits, audit, and user feedback into one reviewable contract.

## Summary

Secure automation combines authorization, bulk design, transaction boundaries, idempotency, observability, and owned recovery. Review these properties together.

## References

- [Well-Architected Trusted](https://architect.salesforce.com/well-architected/trusted/overview)
