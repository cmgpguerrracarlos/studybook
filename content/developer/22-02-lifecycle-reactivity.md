---
id: dev22-02
slug: lwc-lifecycle-and-reactivity
title: LWC Lifecycle and Reactivity
summary: Place initialization, DOM work, and cleanup in the correct component lifecycle phases.
module: lightning-web-components
moduleTitle: "Lightning Web Components: Lifecycle, Composition, Data Access, Events, and Security"
track: developer
level: intermediate
order: 2
objectives: [Use lifecycle callbacks, Update state immutably, Prevent render loops and leaked listeners]
prerequisites: [dev22-01]
tags: [lwc, lifecycle, reactivity, javascript]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Lifecycle Hooks
    url: https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks
---

# LWC Lifecycle and Reactivity

The framework constructs, connects, renders, rerenders, and disconnects components. Put work in the callback whose guarantees match the need.

`constructor` initializes internal state but cannot depend on rendered DOM. `connectedCallback` runs when inserted and can subscribe to a service; it may run more than once if the element is moved. `renderedCallback` runs after rendering and must guard one-time third-party initialization. `disconnectedCallback` removes listeners and subscriptions. `errorCallback` can act as a boundary for descendant errors.

```javascript
connectedCallback() {
  this.boundHandler = this.handleWindowResize.bind(this);
  window.addEventListener('resize', this.boundHandler);
}

disconnectedCallback() {
  window.removeEventListener('resize', this.boundHandler);
}
```

Prefer platform and component-local APIs over window listeners; the example demonstrates symmetrical cleanup.

## Reactive updates

Assign new objects or arrays when state changes:

```javascript
this.rows = this.rows.map(row =>
  row.id === changed.id ? { ...row, status: changed.status } : row
);
```

This is clearer than mutating a nested value and wondering whether a rerender is observed. Getters used by templates should be deterministic and lightweight.

> **Common mistake:** Updating reactive state unconditionally in `renderedCallback`. The update triggers another render and can form a loop.

Async requests can complete after inputs change or the component disconnects. Track a request sequence and ignore stale results. Show loading, empty, success, and error states explicitly.

> **Field note:** Reactivity explains when the view updates; it does not resolve races. Concurrency still needs request identity.

## Summary

Use lifecycle callbacks for their precise guarantees, clean up external subscriptions, update complex state immutably, and protect the UI from stale asynchronous results.

## References

- [Lifecycle Hooks](https://developer.salesforce.com/docs/platform/lwc/guide/create-lifecycle-hooks)
