---
id: dev23-05
slug: packaging-and-versioning
title: Packaging and Versioning
summary: Decide when package boundaries provide ownership, upgrade, and dependency value.
module: integrations-and-delivery
moduleTitle: Integrations, APIs, Callouts, OAuth, Events, Packaging, CI/CD, and Agentforce Extensions
track: developer
level: advanced
order: 5
objectives: [Compare package and unpackaged delivery, Define dependency direction, Plan compatible upgrades]
prerequisites: [dev17-03, dev17-04]
tags: [packaging, unlocked-packages, dependencies, versioning]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Second-Generation Managed Packaging
    url: https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm
  - title: Unlocked Packages
    url: https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_unlocked_pkg_intro.htm
---

# Packaging and Versioning

Packages create explicit metadata ownership, version, and dependency boundaries. They can improve modular delivery, but they also constrain component movement and upgrade behavior. An unpackaged metadata repository is valid when one application and release train own the org.

## Package choices

Unlocked packages support internal modular development with package versions. Second-generation managed packages support distributable applications with namespaces and upgrade contracts. Selection depends on audience, intellectual-property needs, subscriber lifecycle, and dependency strategy.

```json
{
  "packageDirectories": [
    { "path": "packages/domain", "package": "Case Domain", "versionName": "ver 1.0", "versionNumber": "1.0.0.NEXT", "default": false },
    { "path": "packages/app", "package": "Service App", "versionName": "ver 1.0", "versionNumber": "1.0.0.NEXT", "default": true }
  ]
}
```

Exact project fields and commands should follow current packaging documentation.

## Boundaries and upgrades

Keep dependencies acyclic: UI may depend on domain services, but the domain package should not depend on the UI. Public Apex and metadata referenced by subscribers become compatibility commitments. Prefer additive changes, deprecate before removal, and test upgrade paths with existing subscriber state—not only clean installs.

> **Common mistake:** Packaging a tangled application before defining ownership. The package converts accidental coupling into release friction.

Package versions are immutable artifacts. Build from a known commit, retain test evidence, and promote the same version. Track installation keys and credentials securely when used.

> **Field note:** A good package boundary has a named owner, consumers, API surface, and reason to release independently.

## Summary

Use packaging when ownership, dependency control, distribution, or independent upgrades justify it. Design acyclic boundaries and treat exposed metadata as a versioned compatibility surface.

## References

- [Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm)
- [Unlocked Packages](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_unlocked_pkg_intro.htm)
