---
id: dev21-06
slug: static-analysis-and-code-quality
title: Static Analysis and Code Quality Gates
summary: Combine compiler, tests, analyzers, and review without confusing tool output with architecture.
module: testing-and-debugging
moduleTitle: Testing, Test Data, Mocking, Debugging, Logs, and Code Quality
track: developer
level: advanced
order: 6
objectives: [Layer quality checks, Triage analyzer findings, Keep CI deterministic]
prerequisites: [dev17-06, dev21-01]
tags: [static-analysis, code-quality, ci, code-review]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Code Analyzer
    url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/overview.html
---

# Static Analysis and Code Quality Gates

Quality evidence is layered. Compilation catches syntax and type errors. Static analysis finds risky patterns without executing code. Unit tests prove examples of behavior. Deployment validation checks metadata in a target. Review evaluates domain and operational consequences.

```shell
sf code-analyzer run --workspace force-app --view detail
sf apex run test --test-level RunLocalTests --result-format json --target-org integration
```

Use the current analyzer syntax and pin the approved version in CI. Store machine-readable results for trend and audit needs.

## Triage findings

A finding has rule, location, severity, and context. Confirm whether it is a true issue, fix the cause, and add a test when behavior changed. Suppress only with a narrow documented justification and expiry or review owner. A large global exclusion hides future defects.

> **Common mistake:** Treating “zero warnings” as proof of secure, bulkified behavior. An analyzer cannot know every data distribution or authorization contract.

## Stable gates

Run fast deterministic checks on every pull request and target-dependent validation after authentication. Fail on newly introduced high-severity issues while creating a measured plan for legacy debt. Upgrading tools can change rules, so review and stage upgrades rather than allowing CI to float.

Review generated XML diffs, permission changes, dynamic SOQL, sharing declarations, and async retry behavior even when analyzers pass.

> **Field note:** A quality gate should tell a developer what failed, where the report is, and how to reproduce it locally.

## Summary

Static analysis strengthens but does not replace testing and review. Pin tools, triage contextually, suppress narrowly, and build gates that remain reproducible.

## References

- [Salesforce Code Analyzer](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/overview.html)
