---
id: common01-02
slug: multitenancy-and-trust
title: Multitenancy and the Trust Model
summary: Explain how shared infrastructure leads to isolation, governor limits, and platform-wide security controls.
module: platform-ecosystem
moduleTitle: Platform Ecosystem, Multitenancy, Metadata, Orgs, and Releases
track: common
level: beginner
order: 2
objectives: [Explain multitenancy, Connect limits to fair resource use, Identify customer responsibilities in the trust model]
prerequisites: [common01-01]
tags: [multitenancy, trust, governor-limits, security]
certifications: [Platform Administrator, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Trust
    url: https://trust.salesforce.com/
  - title: Apex Governor Limits
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm
---

# Multitenancy and the Trust Model

Multitenancy means many customers use shared platform infrastructure while each organization's data and configuration remain logically isolated. Shared operation lets Salesforce deliver platform improvements at scale, but it also requires strong isolation and fair resource governance.

## Isolation and identity

An authenticated request resolves an organization, user, session, and authorization context. Object permissions, field permissions, sharing, and application logic then constrain access. Developers must not bypass these controls simply because Apex can run in system context; administrators must avoid broad permissions used only to fix a setup problem.

Encryption, infrastructure protection, and service availability are shared responsibilities. Salesforce publishes service health and incident information through Trust. Customers still control identity lifecycle, least privilege, integrations, backups appropriate to their risk, and the quality of customizations.

## Resource governance

Governor limits bound work within transactions and time windows. Limits cover database queries, records, DML operations, CPU, heap, callouts, asynchronous jobs, and other resources. Exact values vary by context and release.

```apex
System.debug(Limits.getQueries() + '/' + Limits.getLimitQueries());
```

This diagnostic illustrates that limits are measurable. Architecture should not depend on reaching a precise final unit; it should keep healthy margin for triggers, flows, and managed code sharing the transaction.

> **Common mistake:** Treating limits as a developer-only concern. A record-triggered Flow, report, data load, sharing recalculation, and integration can all encounter platform-scale constraints.

## Designing for trust

Protect secrets in managed credential stores. Review installed packages and connected applications. Separate high-risk duties, monitor authentication and changes, and preserve audit evidence. Test with minimal personas and production-shaped volumes.

> **Field note:** Trust is not a single security setting. It is the result of platform isolation plus correct customer identity, authorization, data, code, and operational choices.

## Summary

Multitenancy provides a managed shared platform with logical isolation and governed resources. Salesforce protects the service; customers must design access, automation, integrations, and operations that preserve that trust.

## References

- [Salesforce Trust](https://trust.salesforce.com/)
- [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm)
