---
id: dev17-02
slug: salesforce-cli-and-authentication
title: Salesforce CLI and Safe Authentication
summary: Install, inspect, and authenticate the Salesforce CLI without putting credentials into source control.
module: developer-environments
moduleTitle: Developer Environments, Metadata, CLI, Git, and Project Structure
track: developer
level: beginner
order: 2
objectives:
  - Use core sf CLI discovery and org commands
  - Name org connections predictably
  - Select safer authentication patterns for humans and automation
prerequisites: [dev17-01]
tags: [cli, authentication, environments, security]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce CLI Setup Guide
    url: https://developer.salesforce.com/docs/platform/salesforce-cli/guide/install-sfdx.html
  - title: Authorize an Org Using a Browser
    url: https://developer.salesforce.com/docs/platform/salesforce-cli/guide/cli-authentication-web.html
---

# Salesforce CLI and Safe Authentication

The `sf` CLI is the scriptable entry point to Salesforce development. Its command families are discoverable, produce machine-readable output, and use locally stored authentication material to identify orgs. Learn the shape of the CLI before memorizing commands.

## Discover before executing

Top-level help lists topics; command-level help documents flags and examples. Checking help on the installed version is safer than copying an old command from a blog.

```shell
sf help
sf org --help
sf project deploy start --help
sf org list --json
```

Use `--json` in automation and inspect the status or exit code instead of parsing decorative console text. For interactive work, human-readable output is usually faster.

## Aliases and defaults

Authenticate with an alias that communicates purpose, not a developer's memory aid. Names such as `billing-dev`, `integration-uat`, and `production-readonly` make destructive mistakes less likely. Always pass `--target-org` in shared scripts even when a local default exists.

```shell
sf org login web --alias billing-dev --set-default
sf org display --target-org billing-dev
sf config list
```

Browser login is appropriate for an interactive workstation because the user can complete the organization's authentication policy. The CLI stores authorization details outside the project. Logging out removes the local authorization but does not necessarily revoke every server-side session.

> **Common mistake:** Committing an authentication URL, private key, access token, or exported environment file. Git history is durable; removing the latest copy does not remove the secret from earlier commits.

## Automation authentication

CI must not depend on a person completing a browser prompt. Use a Salesforce-supported headless OAuth flow and store its private material in the CI secret manager. A connected app or external client app should have narrowly scoped policies, a dedicated integration identity, and permissions suited to deployment—not broad day-to-day administration.

Avoid printing diagnostic objects that contain tokens. Mask known secret variables, limit log access, rotate compromised credentials, and make production deployment jobs protected. Authentication answers “who is connecting”; authorization still determines what that identity may do.

## Targets and safety checks

Before a command that changes an org, display the resolved username and instance. Build deployment scripts with explicit parameters and a validation mode. A simple defensive sequence is:

```shell
sf org display --target-org integration-uat
sf project deploy validate --target-org integration-uat --source-dir force-app --test-level RunLocalTests
```

The exact validation flags depend on deployment scope and org type. The important practice is to separate inspection, validation, and execution, and to fail when the selected target is unexpected.

CLI plugins extend functionality, but every plugin is executable code. Pin reviewed versions in CI, install from trusted sources, and periodically remove abandoned plugins. Prefer built-in commands when they cover the need.

> **Field note:** Keep a short team table mapping aliases to purpose, owner, data sensitivity, and refresh policy. It prevents “dev” from silently meaning different orgs to different people.

## Troubleshooting method

When a command fails, capture the command version, target alias, exit code, and JSON error without capturing secrets. Confirm network access and org status, then reduce the operation to the smallest reproducible command. Re-authentication is appropriate for an expired or revoked session, not as a universal fix for metadata or permission errors.

## Summary

Use CLI help as the current contract, descriptive aliases as a safety feature, and explicit target flags in automation. Keep secrets outside the repository and grant deployment identities only the access their job requires.

## References

- [Install Salesforce CLI](https://developer.salesforce.com/docs/platform/salesforce-cli/guide/install-sfdx.html)
- [Authorize an Org Using a Browser](https://developer.salesforce.com/docs/platform/salesforce-cli/guide/cli-authentication-web.html)
