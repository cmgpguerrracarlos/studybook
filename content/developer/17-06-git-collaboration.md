---
id: dev17-06
slug: git-collaboration-for-salesforce
title: Git Collaboration for Salesforce Metadata
summary: Review and merge Salesforce source with small changes, meaningful commits, and metadata-aware conflict handling.
module: developer-environments
moduleTitle: Developer Environments, Metadata, CLI, Git, and Project Structure
track: developer
level: intermediate
order: 6
objectives:
  - Design a practical branch and review workflow
  - Resolve decomposed metadata conflicts safely
  - Keep generated and sensitive files out of commits
prerequisites: [dev17-03, dev17-04]
tags: [git, collaboration, code-review, metadata]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Source-Driven Development
    url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/development-models.html
  - title: Salesforce Code Analyzer
    url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/overview.html
---

# Git Collaboration for Salesforce Metadata

Git provides history and merge mechanics, but a Salesforce team must supply metadata-aware discipline. Small, coherent changes are easier to understand, validate, and reverse than periodic dumps from a shared org.

## Branch around a deliverable

Start from the current integration branch, create a short-lived branch, and commit one logical capability at a time. An Apex class, its tests, required fields, and permission changes may belong together. An unrelated layout cleanup does not.

```shell
git switch -c feature/case-priority-routing
git status --short
git diff --check
git add force-app/main/default
git commit -m "Add priority-based case routing"
```

Before staging, inspect every file. Retrieval can introduce changes to XML ordering, profile permissions, or components touched by another person. Never stage an entire directory solely because it is convenient.

## Review for platform behavior

A useful review asks more than whether code compiles:

- Does the change enforce record-level and field-level security where required?
- Is Apex bulkified and selective?
- Are permissions included without granting unrelated access?
- Are flows, validation rules, and triggers interacting predictably?
- Can the change be deployed before or after dependent components?
- Are tests proving behavior rather than chasing coverage?

Automated analysis can detect patterns, but reviewers remain responsible for the application boundary and operational consequences.

> **Field note:** Include the target behavior, metadata inventory, test evidence, and rollback or mitigation note in the pull request. Reviewers should not have to reconstruct intent from XML.

## Conflict handling

Decomposed source format reduces conflicts, but the same field, permission set, or Lightning page can still be edited on two branches. Resolve conflicts semantically. Read both versions, determine the combined intended configuration, edit it once, and validate it in an org.

Do not accept “ours” or “theirs” for a large XML file without understanding what disappears. Metadata XML often contains unordered collections whose textual order is not business meaning. A clean textual merge can still remove a component reference or create an invalid dependency.

```shell
git diff --name-only --diff-filter=U
git diff --check
sf project deploy validate --source-dir force-app --target-org integration
```

> **Common mistake:** Resolving a profile conflict by keeping every permission from both sides. That can silently expand access. Prefer permission sets with clear ownership and review each added permission.

## Ignore and protect

Ignore `.sf`, local logs, coverage output, editor state, temporary manifests, and generated deployment artifacts unless the team has a documented reason to version them. Never commit tokens, private keys, real customer exports, or unmasked logs. Enable secret scanning and branch protection where the hosting platform supports them.

Large binary files make history costly and provide poor diffs. Store only necessary, optimized static resources, and consider an artifact system for generated packages or test reports.

## Hot fixes and release branches

When production requires an emergency fix, branch from the deployed release, make the smallest safe change, validate it, and then merge or cherry-pick the resulting commit back into every continuing line. The source repository must regain a single account of intended state. Editing production without reconciliation creates the next incident.

## Summary

Git works for Salesforce when changes are narrow, retrieved intentionally, reviewed for platform effects, and validated after semantic conflict resolution. Protect secrets and reconcile every production hot fix into continuing source.

## References

- [Salesforce Development Models](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/development-models.html)
- [Salesforce Code Analyzer](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/overview.html)
