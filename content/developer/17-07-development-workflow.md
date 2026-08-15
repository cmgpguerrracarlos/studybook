---
id: dev17-07
slug: repeatable-development-workflow
title: A Repeatable Salesforce Development Workflow
summary: Combine environments, source, tests, review, and deployment into a safe end-to-end feature workflow.
module: developer-environments
moduleTitle: Developer Environments, Metadata, CLI, Git, and Project Structure
track: developer
level: advanced
order: 7
objectives:
  - Plan an end-to-end source-driven change
  - Define evidence at each promotion gate
  - Recover source integrity after failures and hot fixes
prerequisites: [dev17-04, dev17-05, dev17-06]
tags: [workflow, ci, release-management, observability]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce CLI Continuous Integration
    url: https://developer.salesforce.com/docs/platform/salesforce-cli/guide/continuous-integration.html
  - title: Apex Testing
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing.htm
---

# A Repeatable Salesforce Development Workflow

A workflow is effective when it gives fast feedback locally and increasingly strong evidence as a change approaches production. The following model is intentionally tool-light: it can be implemented in many CI systems without making the CI vendor part of the application architecture.

## Step 1: define the change

Describe observable behavior, affected users, data and security implications, metadata dependencies, and a rollback or mitigation path. Split work so that each change can be reviewed. For risky schema evolution, prefer additive steps: introduce a new field or API, migrate callers and data, observe usage, then remove the old element in a later release.

## Step 2: create an isolated environment

Create a scratch org or use an assigned development sandbox. Deploy the branch baseline before making declarative changes. Assign a permission set representing the developer or tester persona and seed fictional records.

```shell
sf org create scratch --definition-file config/project-scratch-def.json --alias feature-dev --duration-days 7
sf project deploy start --target-org feature-dev
sf org assign permset --name App_Developer --target-org feature-dev
```

The commands are examples; scripts should check every exit code and use explicit targets.

## Step 3: implement vertically

Develop a thin slice that includes metadata, server logic, UI, permissions, and tests needed for one behavior. Retrieve scoped declarative work immediately. Run formatting only through the repository's configured tool, then inspect the diff. Exercise the feature as both an authorized and unauthorized user.

> **Common mistake:** Testing only as a System Administrator. Elevated access hides missing permission sets, sharing assumptions, and field-security defects.

## Step 4: verify locally and in CI

The local gate should include static analysis, focused Apex and JavaScript tests, and a deployment to the isolated org. CI should start from a clean checkout, install pinned tooling, authenticate from protected secrets, validate metadata, run the agreed test suite, and retain redacted results.

```shell
sf apex run test --tests CaseRoutingServiceTest --result-format json --wait 20 --target-org feature-dev
sf project deploy validate --manifest manifest/package.xml --test-level RunLocalTests --target-org integration
```

Coverage is one signal. Assertions, negative cases, bulk scenarios, and user-access scenarios make tests meaningful.

## Step 5: review and integrate

Require review from someone who understands the affected domain. The pull request should explain business behavior, list important metadata, show test evidence, and call out manual or environment-specific steps. After merge, deploy the merged commit to integration; do not rely solely on the feature branch's earlier success.

## Step 6: promote one artifact

Identify the exact commit and manifest validated for release. Promote that unchanged source through staging and production. A successful validation can support quick deployment when eligible, but the team still needs a release window, responsible operator, communication plan, and post-deployment checks.

> **Field note:** A rollback is not always “deploy the old files.” Schema deletion and data transformation may be irreversible. Define a safe-forward mitigation, feature switch, or compatibility period where necessary.

## Step 7: observe and reconcile

Verify critical transactions, asynchronous jobs, integration errors, and user access after deployment. If an emergency change is made directly in an org, retrieve only the intended delta, review it, commit it to the release line, and propagate it forward.

Record release evidence: commit, deployment job, test results, known limitations, and ownership. This turns troubleshooting from archaeology into an operational process.

## Summary

A safe workflow moves a small, source-controlled change through isolated implementation, clean CI validation, domain review, artifact promotion, and post-release observation. Its quality is measured by reproducibility and evidence, not the number of tools involved.

## References

- [Continuous Integration with Salesforce CLI](https://developer.salesforce.com/docs/platform/salesforce-cli/guide/continuous-integration.html)
- [Testing Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing.htm)
