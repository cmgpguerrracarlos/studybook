---
id: dev17-05
slug: scratch-orgs-sandboxes-and-test-environments
title: Scratch Orgs, Sandboxes, and Test Environments
summary: Match environment type to development, integration, performance, and acceptance risks.
module: developer-environments
moduleTitle: Developer Environments, Metadata, CLI, Git, and Project Structure
track: developer
level: intermediate
order: 5
objectives:
  - Compare scratch org and sandbox lifecycles
  - Design an environment promotion path
  - Seed safe, deterministic development data
prerequisites: [dev17-04]
tags: [scratch-orgs, sandboxes, testing, environments]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Scratch Orgs
    url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/scratch-orgs.html
  - title: Sandbox Types and Templates
    url: https://help.salesforce.com/s/articleView?id=sf.data_sandbox_environments.htm&type=5
---

# Scratch Orgs, Sandboxes, and Test Environments

No single Salesforce environment answers every development question. The right choice depends on lifetime, source ownership, data volume, production similarity, feature availability, and the people who must use it.

## Scratch orgs

A scratch org is disposable and created from a Dev Hub. Its definition can request an edition, features, and settings. Because it starts empty and expires, it rewards automation: deploy source, assign permissions, and load a small dataset through scripts.

```json
{
  "orgName": "Case Routing Development",
  "edition": "Enterprise",
  "features": ["ServiceCloud"],
  "settings": {
    "lightningExperienceSettings": {
      "enableS1DesktopEnabled": true
    }
  }
}
```

Feature names and supported settings must be verified against current documentation. A definition file expresses required capabilities but cannot perfectly reproduce production licenses, installed packages, data, or history.

```shell
sf org create scratch --definition-file config/project-scratch-def.json --alias routing-dev --duration-days 7
sf project deploy start --target-org routing-dev
sf org assign permset --name Case_Routing_Developer --target-org routing-dev
```

> **Field note:** If creating a scratch org requires an undocumented afternoon of clicking, the project has exposed missing automation. Capture the step or explicitly record why it cannot be automated.

## Sandboxes

Sandboxes are copies associated with a production org. Developer and Developer Pro sandboxes focus on configuration with limited data capacity. Partial Copy uses a sandbox template and sampled production data. Full sandboxes provide the highest fidelity and are suited to selected staging, performance, and acceptance work, but refresh time and availability make them expensive resources.

A sandbox can reproduce installed packages, feature settings, and complex configuration more faithfully than a generic scratch org. It can also accumulate configuration drift. Refresh and ownership policies are therefore part of its design.

## A layered strategy

Use fast, disposable environments for feature feedback; a shared integration environment for combined metadata; a production-like environment for release validation; and specialized environments for performance or user acceptance when the risk justifies them. Promote the same reviewed artifact instead of rebuilding it at every stage.

Data must match the test purpose. Unit tests create their own records. Developer seeding uses fictional deterministic records. Integration testing may require representative relationships and volumes, while production-derived data requires masking and controlled access.

> **Common mistake:** Using a Full sandbox by default because it is “closest to production.” Large, sensitive datasets slow work and widen access without improving every test.

## Drift and reset

Shared sandboxes invite hot fixes. Detect drift by retrieving scoped metadata and comparing it to the release branch, but do not blindly commit all differences. Establish whether production, the release artifact, or an emergency change is authoritative. After a production hot fix, retrieve the intended change into source and propagate it through active branches.

Scratch org expiration is a feature: it verifies that setup is reproducible. Persistent sandboxes need scheduled refresh decisions, post-copy scripts or runbooks, integration credential replacement, email deliverability controls, and data masking.

## Summary

Scratch orgs optimize isolation and reproducibility; sandboxes optimize fidelity to a particular production org. Combine environment types according to risk, seed only the data each test needs, and make reset and drift policies explicit.

## References

- [Develop Against Scratch Orgs](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/scratch-orgs.html)
- [Sandbox Types and Templates](https://help.salesforce.com/s/articleView?id=sf.data_sandbox_environments.htm&type=5)
