---
id: dev17-04
slug: retrieve-deploy-and-validate-metadata
title: Retrieve, Deploy, and Validate Metadata
summary: Move metadata deliberately between source and orgs while controlling scope, tests, and destructive changes.
module: developer-environments
moduleTitle: Developer Environments, Metadata, CLI, Git, and Project Structure
track: developer
level: intermediate
order: 4
objectives:
  - Select retrieval and deployment scopes
  - Distinguish deploy, validate, and quick deploy workflows
  - Identify metadata dependency and deletion risks
prerequisites: [dev17-03]
tags: [metadata-api, deployment, validation, manifests]
certifications: [Platform Developer I, Platform App Builder]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Deploy and Retrieve Project Source
    url: https://developer.salesforce.com/docs/platform/salesforce-cli/guide/deploy-retrieve.html
  - title: Metadata Coverage Report
    url: https://developer.salesforce.com/docs/success/metadata-coverage-report/references/metadata-coverage-report
---

# Retrieve, Deploy, and Validate Metadata

Metadata movement should be narrow enough to review and broad enough to include dependencies. The CLI supports paths, metadata selectors, and package manifests; each is useful for a different question.

## Choosing a scope

During development, deploy a small source path to shorten feedback:

```shell
sf project deploy start --source-dir force-app/main/default/classes
```

For a controlled release, use `manifest/package.xml` so the intended component set is explicit. Metadata selectors are convenient for a type or member. Never assume retrieving an entire type is harmless: profiles, layouts, and large object definitions can produce noisy changes that hide the work you wanted.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>CaseRoutingService</members>
    <name>ApexClass</name>
  </types>
  <version>65.0</version>
</Package>
```

Use an API version supported by the target and repository policy. The example version must be updated by the project maintainers when appropriate.

## Retrieve with intent

Retrieval overwrites local representations of matched metadata. Commit or stash deliberate work first, retrieve the smallest useful scope, and inspect `git diff`. A retrieval can include server-side normalization unrelated to your edit.

```shell
sf project retrieve start --manifest manifest/package.xml --target-org billing-dev
git diff -- force-app
```

> **Common mistake:** Assuming “no local conflict” means “no team conflict.” Another branch can change the same XML member even if the org retrieval completed successfully.

## Validation and test levels

A validation runs deployment checks without committing the metadata. For a production-oriented pipeline, validation should use the same source artifact, target, and appropriate Apex test level intended for release. A later quick deployment can reuse a recent successful validation if Salesforce's eligibility rules are satisfied. If source changes, validate again.

```shell
sf project deploy validate \
  --manifest manifest/package.xml \
  --target-org production \
  --test-level RunLocalTests
```

Tests prove executable assertions, not configuration completeness. Deployment can still fail because a referenced field, permission, feature, or managed package is absent. Maintain dependency-aware manifests and validate in a representative org.

## Supported and unsupported metadata

Not every Setup change is available through every API version or tool. Consult the Metadata Coverage Report. For settings not deployable as metadata, document an automated API/data step when supported or an explicit administrative runbook. Do not leave an invisible manual step known only to one person.

## Deletions

Deleting a source file does not always mean “delete this component in the org.” Metadata API destructive changes are explicit and high risk. Review dependencies, back up what is recoverable, validate the destructive manifest, and sequence callers before callees. Removing a field can destroy data and break reports, integrations, formulas, flows, and code.

> **Field note:** Treat destructive changes as a migration: identify consumers, introduce replacements, move usage, observe, and delete only after evidence shows the old component is unused.

## Failure analysis

Read component failures separately from test failures. The first failing message may be a downstream symptom. Confirm target features, dependency order, API version, and permissions. Store machine-readable results as pipeline artifacts while redacting secrets. Retrying an unchanged deployment is useful only for a genuinely transient platform or network problem.

## Summary

Use paths for focused iteration, manifests for reviewed releases, validation for target-specific evidence, and explicit procedures for unsupported or destructive changes. A successful metadata operation is reproducible only when scope, version, target, dependencies, and tests are all controlled.

## References

- [Deploy and Retrieve Project Source](https://developer.salesforce.com/docs/platform/salesforce-cli/guide/deploy-retrieve.html)
- [Metadata Coverage Report](https://developer.salesforce.com/docs/success/metadata-coverage-report/references/metadata-coverage-report)
