---
id: common01-04
slug: salesforce-org-types
title: Salesforce Org Types and Environments
summary: Match production, sandbox, scratch, and Developer Edition environments to their intended work.
module: platform-ecosystem
moduleTitle: Platform Ecosystem, Multitenancy, Metadata, Orgs, and Releases
track: common
level: intermediate
order: 4
objectives: [Compare org types, Select an environment by risk, Explain refresh and expiration consequences]
prerequisites: [common01-03]
tags: [orgs, sandboxes, scratch-orgs, environments]
certifications: [Platform Administrator, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Sandbox Environments
    url: https://help.salesforce.com/s/articleView?id=sf.data_sandbox_environments.htm&type=5
  - title: Scratch Orgs
    url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/scratch-orgs.html
---

# Salesforce Org Types and Environments

An org is an isolated Salesforce environment. Production supports live operations. Other org types exist to learn, build, test, train, and validate without exposing production work to unnecessary risk.

| Environment | Strength | Important limitation |
|---|---|---|
| Production | Real configuration and data | Changes affect business operations |
| Developer sandbox | Persistent configuration copy | Limited data and possible drift |
| Partial Copy | Representative sampled data | Refresh and masking governance |
| Full sandbox | Highest production fidelity | Costly refresh and sensitive data |
| Scratch org | Disposable and source-driven | Expiration and incomplete production parity |
| Developer Edition | Persistent learning environment | Not tied to a production release path |

## Match environment to question

Use isolated development for quick feature feedback, integration environments for combined metadata, production-like staging for release evidence, and dedicated acceptance or performance environments when risk justifies them. A Full sandbox is not automatically best: large sensitive datasets can slow testing without improving a focused configuration check.

Scratch orgs expose missing automation because they must be created, configured, populated, and discarded. Persistent sandboxes better reproduce installed packages and complex production settings but accumulate drift.

> **Common mistake:** Using one shared sandbox for development, integration, training, and acceptance. Competing work makes test results irreproducible.

## Lifecycle controls

Document owner, purpose, data classification, refresh or expiration policy, integrations, email deliverability, and post-copy steps for each environment. Replace production credentials and mask copied personal data. Preserve work in source before sandbox refresh or scratch-org expiration.

> **Field note:** Environment fidelity is multidimensional: metadata, features, licenses, data shape, volume, users, integrations, and history can each differ.

## Summary

Choose org types from the risk and evidence needed. Disposable orgs optimize reproducibility; sandboxes optimize production similarity. Govern lifecycle, data, integrations, and drift explicitly.

## References

- [Sandbox Environments](https://help.salesforce.com/s/articleView?id=sf.data_sandbox_environments.htm&type=5)
- [Scratch Orgs](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/scratch-orgs.html)
