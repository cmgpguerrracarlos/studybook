---
id: common01-03
slug: metadata-and-data
title: Metadata, Data, and Configuration
summary: Classify platform artifacts by lifecycle so they can be deployed, migrated, backed up, and governed correctly.
module: platform-ecosystem
moduleTitle: Platform Ecosystem, Multitenancy, Metadata, Orgs, and Releases
track: common
level: beginner
order: 3
objectives: [Distinguish metadata from business data, Choose a migration mechanism, Recognize mixed-lifecycle configuration]
prerequisites: [common01-01]
tags: [metadata, data, configuration, deployment]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Metadata API Developer Guide
    url: https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm
---

# Metadata, Data, and Configuration

Metadata describes the application; data records facts processed by it. This distinction determines how an artifact moves, how it is reviewed, and what backup restores it.

## Classify by lifecycle

Custom fields, validation rules, permission sets, flows, Apex classes, and Lightning pages are metadata. Accounts, Opportunities, and Cases are data. Metadata API and source-driven tools move supported definitions; data tools and APIs move records.

Some artifacts require closer analysis. Custom Metadata Type records are deployable configuration and suit non-secret rules that travel with releases. Custom Settings and ordinary custom-object records are runtime data, even if people call them configuration. Named Credentials and External Credentials divide deployable definitions from protected authentication material.

> **Field note:** Ask who owns the value, whether it differs by environment, whether it is secret, and whether a release or business process changes it.

## Stable identity

Metadata names and external IDs are more portable than Salesforce record IDs. Hard-coded IDs fail between orgs. Resolve queues, record types, and configuration from stable developer names or controlled metadata, then handle missing configuration explicitly.

## Deployment consequences

Retrieving metadata can overwrite local files, while deploying metadata can activate automation immediately. Deleting a field can destroy data and break reports, Flow, Apex, formulas, and integrations. Treat destructive changes as migrations: add replacements, move consumers and data, observe, then remove.

```xml
<CustomField xmlns="http://soap.sforce.com/2006/04/metadata">
  <fullName>Source_Key__c</fullName>
  <externalId>true</externalId>
  <label>Source Key</label>
  <type>Text</type>
  <length>80</length>
  <unique>true</unique>
</CustomField>
```

The example illustrates deployable schema metadata. API versions and component details must follow the current project.

> **Common mistake:** Treating a data backup as a complete application backup. Records without metadata, permissions, automation, and integration configuration do not recreate usable behavior.

## Summary

Classify artifacts by lifecycle, sensitivity, and environment variance. Use metadata deployment for application definitions, data tools for records, stable keys across orgs, and migration plans for destructive changes.

## References

- [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)
