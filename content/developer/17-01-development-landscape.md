---
id: dev17-01
slug: development-landscape
title: The Salesforce Development Landscape
summary: Understand orgs, metadata-driven development, and the tools that connect a local project to the Salesforce platform.
module: developer-environments
moduleTitle: Developer Environments, Metadata, CLI, Git, and Project Structure
track: developer
level: beginner
order: 1
objectives:
  - Distinguish runtime data from metadata
  - Choose an appropriate org for development work
  - Explain the source-driven development loop
prerequisites: []
tags: [platform, orgs, metadata, source-driven-development]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce DX Developer Guide
    url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/development-models.html
  - title: Metadata API Developer Guide
    url: https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm
---

# The Salesforce Development Landscape

Salesforce development is unusual because the application runtime, database, security engine, and deployment system are part of one managed platform. You write code locally, but Apex executes in an org and Lightning Web Components ultimately run within Salesforce security and UI boundaries. Productive developers learn to reason about both worlds at once.

## Orgs, data, and metadata

An **org** is an isolated Salesforce environment. Production holds live business operations. Sandboxes copy some or all production configuration for development and testing. Scratch orgs are short-lived, source-driven environments created from a definition file. Developer Edition orgs are persistent environments suitable for learning and small experiments.

Business records such as Accounts and Opportunities are data. Definitions such as custom objects, Apex classes, permission sets, and Lightning pages are metadata. Metadata can be retrieved into files, reviewed in Git, and deployed between orgs. Some features mix both ideas: a Custom Metadata Type has a metadata definition and deployable records, while ordinary Account records are data and normally are not deployed.

> **Field note:** Ask “does this describe the application, or is it an application record?” before choosing Metadata API, Data Loader, or a custom migration approach.

## The source-driven loop

A reliable development loop makes the repository the durable record of intended configuration:

1. Start from a reviewed branch and create or select a development org.
2. Deploy the project source to that org.
3. Implement a small change and retrieve any declarative metadata created in Setup.
4. Run focused tests and inspect the resulting diff.
5. Commit coherent source changes, then validate them in a separate environment.

This differs from an org-driven model, where people configure a long-lived org first and retrieve changes later. Org-driven work can be practical for an established sandbox, but it increases the risk that the org contains untracked experiments. Teams should explicitly choose a model rather than drift between them.

## Tool responsibilities

The `sf` command-line interface authenticates orgs, creates projects, deploys metadata, runs Apex tests, imports sample data, and drives automation. Salesforce Extensions for Visual Studio Code add language services and invoke many of the same CLI operations. Git records source history and supports review; it does not understand Salesforce dependencies by itself. Metadata API transports supported components but does not decide whether a change is safe.

```shell
sf --version
sf org list
sf project deploy preview --source-dir force-app
```

The preview command is a useful first check: it shows what a deployment would attempt without treating the command as the design review.

## Environment boundaries

Never assume a successful deployment proves correct behavior. An org can differ in licenses, enabled features, data shape, sharing, and integration configuration. Represent what can be represented in source; document the rest; and validate against an environment close enough to production for the risk involved.

Credentials and tokens belong in the operating system or CI secret store, never in the repository. Prefer named credentials for callouts, permission sets for access, and environment-specific configuration that is intentionally injected.

> **Common mistake:** Treating a shared sandbox as the only copy of unfinished work. A refresh, manual overwrite, or conflicting change can erase it. Retrieve and commit valuable work early.

## Summary

Salesforce development connects local source control to managed orgs through metadata-aware tools. Separate metadata from business data, choose an explicit development model, protect credentials, and validate changes in environments that represent the intended runtime.

## References

- [Development Models](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/development-models.html)
- [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)
