---
id: dev22-03
slug: lwc-composition-and-public-apis
title: Component Composition and Public APIs
summary: Compose components with properties, methods, slots, and narrow ownership boundaries.
module: lightning-web-components
moduleTitle: "Lightning Web Components: Lifecycle, Composition, Data Access, Events, and Security"
track: developer
level: intermediate
order: 3
objectives: [Design public component properties, Use slots for presentation composition, Keep data ownership predictable]
prerequisites: [dev22-02]
tags: [lwc, composition, api, slots]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Compose Components
    url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-compose
---

# Component Composition and Public APIs

Composition builds a page from components with clear ownership. Parents pass data down through public properties; children notify parents through events. This one-way model makes changes traceable.

```javascript
import { api, LightningElement } from 'lwc';

export default class CaseBadge extends LightningElement {
  @api status;
  get tone() {
    return this.status === 'Escalated' ? 'warning' : 'neutral';
  }
}
```

```html
<c-case-badge status={caseRecord.status}></c-case-badge>
```

Treat incoming objects as parent-owned. Do not mutate an `@api` object; dispatch an intent event and let the owner update state.

## Methods and slots

An `@api` method can expose an imperative operation such as focus or validation, but overuse couples the parent to child implementation timing. Prefer declarative properties for state.

Slots let a wrapper accept markup without knowing its content. They work well for layout and presentation regions. Document slot names and empty behavior as part of the public contract.

> **Common mistake:** Passing an entire record graph to every child. Narrow properties improve security review, rerender reasoning, and reuse.

## Ownership boundaries

The component that fetches data should usually own loading and errors, while presentational children receive ready values. For independent regions, separate containers can fetch their own data. Avoid a universal page component that owns every field and event.

> **Field note:** Public component APIs are versioned interfaces. Renaming an `@api` property can break Lightning App Builder configuration and parent markup.

## Summary

Compose LWC through narrow public properties, event-based intent, and slots. Keep mutation with the state owner and use imperative child methods only for genuine commands.

## References

- [Compose Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-compose)
