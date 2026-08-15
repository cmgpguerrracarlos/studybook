---
id: dev23-01
slug: salesforce-api-landscape
title: The Salesforce API Landscape
summary: Select REST, SOAP, Bulk, Composite, or event APIs according to contract, volume, and latency.
module: integrations-and-delivery
moduleTitle: Integrations, APIs, Callouts, OAuth, Events, Packaging, CI/CD, and Agentforce Extensions
track: developer
level: intermediate
order: 1
objectives: [Compare Salesforce APIs, Match API to workload, Design versioned integration boundaries]
prerequisites: [dev19-05, dev20-07]
tags: [api, rest, soap, bulk-api, integration]
certifications: [Platform Developer I]
contentType: release-specific
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Platform APIs
    url: https://developer.salesforce.com/docs/platform/overview
  - title: REST API Developer Guide
    url: https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_rest.htm
---

# The Salesforce API Landscape

Salesforce offers several APIs because integration workloads differ. Choose from data volume, latency, transaction coupling, schema expectations, and client capability—not from familiarity alone.

## Common choices

REST API provides resource-oriented JSON access and is a practical default for interactive integrations. SOAP API offers a formal WSDL contract for clients that rely on generated types. Bulk API processes large data jobs asynchronously. Composite resources can reduce network round trips for supported dependent operations. Pub/Sub and event APIs support event-driven communication rather than polling.

Salesforce APIs are versioned. Pin a supported version, test upgrades deliberately, and monitor retirement announcements. A version does not protect a client from every admin schema change, such as deleting a custom field it consumes.

```json
{
  "Name": "Northwind",
  "Source_Key__c": "customer-1042"
}
```

Stable external keys support idempotent upsert and reconciliation.

> **Common mistake:** Sending millions of records through repeated synchronous REST calls. Bulk workloads need bulk protocols and job-level monitoring.

## Contract design

Document fields, null semantics, identity, ordering, retry behavior, permissions, rate expectations, and error mapping. Minimize the integration user's access. A connected system should not inherit System Administrator convenience.

Use standard APIs before creating custom Apex REST. A custom API is justified when it provides a stable business operation, validated transaction, or tailored contract unavailable from standard resources.

> **Field note:** Select the API only after writing the workload envelope: records per hour, maximum payload, tolerated delay, and failure recovery owner.

## Summary

REST, SOAP, Bulk, Composite, and event APIs solve different integration shapes. Version contracts, use durable identity, grant least privilege, and choose from measured workload needs.

## References

- [Salesforce Platform APIs](https://developer.salesforce.com/docs/platform/overview)
- [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_rest.htm)
