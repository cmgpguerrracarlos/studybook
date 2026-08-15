---
id: common01-06
slug: seasonal-releases
title: Seasonal Releases and Readiness
summary: Prepare customizations and users for Salesforce Spring, Summer, and Winter releases.
module: platform-ecosystem
moduleTitle: Platform Ecosystem, Multitenancy, Metadata, Orgs, and Releases
track: common
level: intermediate
order: 6
objectives: [Explain seasonal release cadence, Build a readiness workflow, Classify release-sensitive content]
prerequisites: [common01-04]
tags: [releases, release-notes, maintenance, regression-testing]
certifications: [Platform Administrator, Platform Developer I]
contentType: release-specific
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Release Resources
    url: https://www.salesforce.com/releases/
  - title: Release Notes
    url: https://help.salesforce.com/s/articleView?id=release-notes.salesforce_release_notes.htm&type=5
---

# Seasonal Releases and Readiness

Salesforce delivers Spring, Summer, and Winter seasonal releases. Releases add features, change behavior, retire older capabilities, and can require administrator or developer action. Readiness is a continuous maintenance process, not a weekend checklist.

## Readiness loop

Inventory critical business processes, integrations, custom code, packages, browsers, mobile usage, and security dependencies. Review release notes using filters relevant to enabled products. Classify items as automatic change, optional enablement, required action, deprecation, or opportunity.

Test critical paths in preview environments where available. Include minimal user personas, automation composition, API clients, scheduled jobs, and high-volume operations. Update training and support guidance before user-visible change.

> **Field note:** Assign every relevant release note an owner and decision. “Reviewed” without impact, action, evidence, and due date is not readiness.

## Release-sensitive design

Pin API versions where the interface requires it, but maintain an upgrade plan. Avoid relying on undocumented UI structure or behavior. Track `reviewedAgainst` and `lastReviewed` for learning and operational documentation so stale instructions are visible.

After the release, execute smoke tests and watch integration failures, async jobs, login issues, and support volume. Remove temporary mitigations and capture newly enabled capability in source and runbooks.

> **Common mistake:** Testing only newly announced features. Existing automation can be affected by security, runtime, browser, API, and platform behavior changes.

## Summary

Seasonal releases require inventory, impact classification, preview testing, communication, post-release observation, and documented ownership. Treat release currency as part of application quality.

## References

- [Salesforce Releases](https://www.salesforce.com/releases/)
- [Salesforce Release Notes](https://help.salesforce.com/s/articleView?id=release-notes.salesforce_release_notes.htm&type=5)
