---
id: dev17-03
slug: salesforce-project-anatomy
title: Salesforce Project Anatomy
summary: Read and organize a Salesforce DX project so that source, configuration, and dependencies remain understandable.
module: developer-environments
moduleTitle: Developer Environments, Metadata, CLI, Git, and Project Structure
track: developer
level: beginner
order: 3
objectives:
  - Explain package directories and source format
  - Organize metadata around cohesive application boundaries
  - Keep environment-specific values out of deployable source
prerequisites: [dev17-02]
tags: [project-structure, source-format, metadata, dependencies]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce DX Project Configuration
    url: https://developer.salesforce.com/docs/platform/salesforce-cli/guide/sfdx-project-json.html
  - title: Salesforce DX Project Structure
    url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/project-setup.html
---

# Salesforce Project Anatomy

A Salesforce DX project is more than a folder accepted by the CLI. Its layout communicates deployable boundaries, API compatibility, and team conventions. A predictable project lowers review cost and makes automation less fragile.

## The project descriptor

At the root, `sfdx-project.json` declares package directories, namespace information when applicable, login URLs, and a source API version. A minimal shape looks like this:

```json
{
  "packageDirectories": [
    { "path": "force-app", "default": true }
  ],
  "name": "customer-service",
  "namespace": "",
  "sourceApiVersion": "65.0"
}
```

The number is an example, not a promise that every org or tool supports it. Upgrade the source API version intentionally, review conversion differences, and test the result. Do not change it merely to silence a compatibility warning.

## Source format

Salesforce DX source format decomposes large Metadata API components into files that work better with Git. An Apex class has a `.cls` body and a `.cls-meta.xml` companion. A Lightning Web Component bundle groups JavaScript, HTML, CSS, tests, and a metadata configuration file in one directory. Custom objects can contain separate files for fields, validation rules, and record types.

```text
force-app/main/default/
  classes/
    CaseRoutingService.cls
    CaseRoutingService.cls-meta.xml
  lwc/
    caseSummary/
      caseSummary.html
      caseSummary.js
      caseSummary.js-meta.xml
  objects/
    Case/
      fields/
      validationRules/
```

The XML companion files determine deployment properties such as status, exposure targets, or API version. Omitting them can make a source set incomplete.

> **Field note:** Organize by deployable capability when package directories are useful, but retain Salesforce's required metadata type folders inside each directory.

## Package directories and dependencies

Multiple package directories can separate stable libraries, domain logic, and an application layer. Their order and dependency definitions matter. Do not split code merely to create an impressive tree: a boundary is valuable when it supports ownership, release independence, reuse, or dependency control.

Keep dependencies pointing in one direction. A shared domain library should not import an application-specific UI layer. Cycles are difficult to deploy and even harder to package. Use Apex interfaces or platform events when a genuine boundary needs controlled collaboration.

## Configuration belongs in the right place

Deployable settings can live in metadata, but secrets and environment endpoints must not. Named Credentials and External Credentials provide managed callout configuration. Custom Metadata Types work well for non-secret application rules that should move with releases. Custom Settings or ordinary records may suit runtime data, depending on access and lifecycle.

Use scratch org definition files to request features and settings required for disposable environments. Keep sample data small, fictional, and separate from metadata. A repository should let a new developer understand what is created automatically and what must be requested from an administrator.

> **Common mistake:** Storing production record IDs in Apex or metadata. IDs vary by org. Resolve records by a stable external key or configuration abstraction, then handle a missing mapping explicitly.

## Naming and generated material

Prefer domain names such as `EntitlementCalculator` over implementation-history names such as `NewHelper2`. Ignore local auth, logs, coverage files, and build output. Commit lockfiles and scripts needed for repeatable tooling. If code generation is necessary, document whether generated files are committed and how reviewers can reproduce them.

## Summary

A strong project layout represents real application boundaries, preserves complete metadata components, and separates deployable configuration from secrets and org-specific data. Treat `sfdx-project.json` and directory structure as maintained architecture.

## References

- [Salesforce DX Project Configuration](https://developer.salesforce.com/docs/platform/salesforce-cli/guide/sfdx-project-json.html)
- [Create a Salesforce DX Project](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/project-setup.html)
