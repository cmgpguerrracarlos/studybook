---
id: dev23-04
slug: platform-events-and-change-data-capture
title: Platform Events and Change Data Capture
summary: Decouple publishers and subscribers while designing replay, ordering, and idempotent consumption.
module: integrations-and-delivery
moduleTitle: Integrations, APIs, Callouts, OAuth, Events, Packaging, CI/CD, and Agentforce Extensions
track: developer
level: advanced
order: 4
objectives: [Choose platform events or CDC, Design replay-safe consumers, Define event schemas and ownership]
prerequisites: [dev20-07, dev23-01]
tags: [platform-events, change-data-capture, pub-sub-api, integration]
certifications: [Platform Developer I]
contentType: release-specific
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Platform Events Developer Guide
    url: https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-message-durability.html
  - title: Change Data Capture Developer Guide
    url: https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm
---

# Platform Events and Change Data Capture

Event-driven integration separates the transaction that announces a fact from consumers that react later. Platform events represent application-defined facts or commands. Change Data Capture publishes changes to selected Salesforce records.

## Event contracts

Name an event as a durable business fact such as `Shipment_Requested__e`. Include a business correlation ID, schema-compatible fields, and enough context for consumers to decide whether to fetch more. Avoid copying sensitive record bodies into a broad event channel.

CDC contains change metadata and record fields according to configuration and access. It is useful for replication and reaction to Salesforce data changes, but consumers must handle create, update, delete, undelete, and gap scenarios relevant to their design.

> **Common mistake:** Assuming exactly-once delivery. Consumers must tolerate redelivery and use durable event or business identifiers to avoid duplicate effects.

## Replay and ordering

Retained events can be replayed within documented platform windows using replay identifiers. A replay ID is transport position, not a permanent business ID. Ordering guarantees are scoped; partition business work by a stable aggregate key when order matters and detect stale versions.

```json
{
  "correlationId": "shipment-9271",
  "accountKey": "customer-1042",
  "requestedAt": "2026-08-15T15:30:00Z"
}
```

Subscribers acknowledge only after durable processing according to their client library. Monitor lag, disconnects, replay gaps, poison messages, and terminal failures.

> **Field note:** Version event schemas additively. Consumers should ignore unknown fields and publishers should preserve required meanings.

## Summary

Use platform events for application-defined communication and CDC for record-change streams. Design for redelivery, bounded retention, scoped ordering, schema evolution, and observable consumer recovery.

## References

- [Event Message Durability](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-message-durability.html)
- [Change Data Capture](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm)
