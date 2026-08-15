---
id: dev22-05
slug: lwc-events-and-messaging
title: Events and Lightning Message Service
summary: Communicate upward through DOM events and across unrelated regions through scoped messages.
module: lightning-web-components
moduleTitle: "Lightning Web Components: Lifecycle, Composition, Data Access, Events, and Security"
track: developer
level: intermediate
order: 5
objectives: [Dispatch stable custom events, Control bubbling and composition, Use Lightning Message Service selectively]
prerequisites: [dev22-03]
tags: [lwc, events, lightning-message-service, communication]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Communicate with Events
    url: https://developer.salesforce.com/docs/platform/lwc/guide/events
  - title: Lightning Message Service
    url: https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel
---

# Events and Lightning Message Service

A child component communicates intent upward with a `CustomEvent`. Event names should describe what occurred, and detail should contain the smallest stable payload.

```javascript
this.dispatchEvent(new CustomEvent('casechange', {
  detail: { caseId: this.recordId, status: 'Escalated' }
}));
```

```html
<c-case-editor oncasechange={handleCaseChange}></c-case-editor>
```

Prefer lowercase event names without an `on` prefix. Decide whether the event bubbles or crosses shadow boundaries; the least permissive propagation keeps the public surface small.

> **Common mistake:** Passing a mutable internal object in `detail`. Send primitives or a copied value so listeners cannot alter child state.

## Cross-DOM messaging

Lightning Message Service connects components that are not in one parent-child chain, including supported Aura and Visualforce contexts. Define a message channel in metadata and publish a small versionable payload. Subscribe and release resources according to component lifecycle guidance.

Do not use a message channel as global state management. Messages announce events; the authoritative record should remain in LDS, Apex, or a clear owner. Overly broad application scope can create surprising reactions on complex pages.

> **Field note:** Document every event and message payload as an interface: name, fields, owner, delivery scope, and compatibility expectations.

## Summary

Use DOM events for component hierarchy communication and Lightning Message Service for justified cross-region coordination. Keep payloads minimal, immutable, and explicitly scoped.

## References

- [Communicate with Events](https://developer.salesforce.com/docs/platform/lwc/guide/events)
- [Lightning Message Service](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel)
