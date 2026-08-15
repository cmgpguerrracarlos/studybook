---
id: common01-01
slug: salesforce-platform-overview
title: Salesforce Platform Overview
summary: Understand Salesforce as a metadata-driven application, data, security, automation, and integration platform.
module: platform-ecosystem
moduleTitle: Platform Ecosystem, Multitenancy, Metadata, Orgs, and Releases
track: common
level: beginner
order: 1
objectives: [Identify major platform layers, Distinguish configuration code and data, Explain shared Admin and Developer responsibilities]
prerequisites: []
tags: [platform, architecture, metadata, ecosystem]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Platform Overview
    url: https://developer.salesforce.com/docs/platform/overview
---

# Salesforce Platform Overview

Salesforce is a managed platform for building applications around customer and operational data. The platform supplies a database, identity, authorization, user interface, automation runtime, programming languages, APIs, analytics, and release infrastructure. Administrators and developers work on the same metadata model even when their tools differ.

![Diagram of Salesforce platform layers from user experience through metadata, automation, data, security, and infrastructure](/assets/platform-layers.png)

*Platform layers interact inside one governed runtime; security and metadata shape every layer rather than sitting at the edge.*

## A metadata-driven runtime

An object definition, field, page, permission set, Flow, Apex class, and Lightning Web Component are metadata. Records such as Accounts and Cases are data. The platform interprets metadata to create database structures, UI behavior, security decisions, and runtime automation.

| Layer | Examples | Main question |
|---|---|---|
| Experience | Lightning pages, mobile, reports | What can the user understand and do? |
| Logic | Flow, validation, Apex | Which rules and transactions apply? |
| Data | Objects, fields, records | What facts are stored and related? |
| Security | Identity, permissions, sharing | Who may see or change each fact? |
| Integration | APIs, events, callouts | How do trusted systems exchange work? |

> **Field note:** A feature is rarely “only UI” or “only code.” Trace its data, access, automation, limits, and operational ownership before implementation.

## Configuration and code

Declarative tools are source-capable metadata, not prototypes that become unimportant when code appears. Use configuration when it expresses the rule clearly and remains operable by the intended owners. Use code for algorithms, complex transactions, reusable APIs, or boundaries not served by declarative tools. Mixed solutions are normal: a Lightning page hosts an LWC, which calls secure Apex, which updates records and triggers Flow.

## Managed responsibilities

Salesforce operates infrastructure, platform patches, and seasonal releases. Customers remain responsible for users, data quality, permissions, application design, custom code, integration credentials, testing, and release readiness. “Cloud” does not remove governance; it changes where governance is applied.

> **Common mistake:** Assuming a System Administrator view represents every user. Elevated access hides missing permissions, sharing rules, and inaccessible fields.

## Summary

Salesforce combines experience, logic, data, security, and integration in a metadata-driven managed runtime. Admin and Developer paths share the same architecture and must design each capability across its layers.

## References

- [Salesforce Platform Overview](https://developer.salesforce.com/docs/platform/overview)
