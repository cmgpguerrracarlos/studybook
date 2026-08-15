---
id: dev22-07
slug: lwc-testing-and-performance
title: LWC Testing and Performance
summary: Test public behavior and optimize network, rendering, and component boundaries with evidence.
module: lightning-web-components
moduleTitle: "Lightning Web Components: Lifecycle, Composition, Data Access, Events, and Security"
track: developer
level: advanced
order: 7
objectives: [Test rendered behavior, Mock wire and Apex boundaries, Diagnose avoidable rendering and network work]
prerequisites: [dev22-04, dev22-06, dev21-07]
tags: [lwc, jest, testing, performance]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Test Lightning Web Components
    url: https://developer.salesforce.com/docs/platform/lwc/guide/testing
  - title: LWC Performance Best Practices
    url: https://developer.salesforce.com/blogs/2020/06/lightning-web-components-performance-best-practices
---

# LWC Testing and Performance

Component tests should interact through public properties, DOM, and events. Avoid asserting private method calls or framework-generated markup that can change without user impact.

```javascript
const element = createElement('c-case-summary', { is: CaseSummary });
element.recordId = '500000000000001AAA';
document.body.appendChild(element);
await Promise.resolve();
expect(element.shadowRoot.querySelector('lightning-card')).not.toBeNull();
```

Use the project's supported Jest tooling and wire adapter mocks. Reset DOM and mocks between tests. Cover loading, data, empty, error, user action, emitted event, and stale-response behavior.

> **Common mistake:** Taking large snapshots as the main assertion. Small semantic assertions show which behavior broke.

## Performance by design

Reduce server trips by using LDS caching and appropriately shaped requests. Do not fetch fields that are not rendered. Paginate large lists, give repeated templates stable keys, and avoid expensive getters. Split components when it reduces rerender scope or creates a stable data boundary—not merely to increase file count.

Measure in browser tools and a representative org. Network latency, Apex duration, payload size, component count, and third-party scripts can each dominate. Optimize the measured bottleneck.

Lazy-load secondary panels where it improves initial usefulness, while keeping keyboard and screen-reader discovery predictable. Show skeleton or status feedback for work users must await.

> **Field note:** Establish a page budget for initial requests, critical payload, and interaction latency, then watch it in release testing.

## Summary

Test LWC through public behavior and controlled boundaries. Improve performance through data minimization, caching, bounded rendering, and measurement rather than premature micro-optimization.

## References

- [Test Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/testing)
- [LWC Performance Best Practices](https://developer.salesforce.com/blogs/2020/06/lightning-web-components-performance-best-practices)
