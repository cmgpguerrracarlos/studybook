---
id: dev22-04
slug: lwc-data-access
title: LWC Data Access with LDS, Wire, and Apex
summary: Choose Lightning Data Service, wire adapters, or Apex according to transaction and data-shape needs.
module: lightning-web-components
moduleTitle: "Lightning Web Components: Lifecycle, Composition, Data Access, Events, and Security"
track: developer
level: intermediate
order: 4
objectives: [Select a data access mechanism, Handle wire states, Refresh stale data intentionally]
prerequisites: [dev22-03, dev18-06]
tags: [lwc, lightning-data-service, wire, apex]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Work with Salesforce Data
    url: https://developer.salesforce.com/docs/platform/lwc/guide/data-guideline.html
  - title: Wire Apex Methods
    url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method
---

# LWC Data Access with LDS, Wire, and Apex

Prefer Lightning Data Service and UI API adapters for standard record access because they integrate caching and enforce Salesforce data access. Use Apex when a use case needs multi-object orchestration, custom transactions, or a data shape not provided by UI API.

```javascript
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import SUBJECT_FIELD from '@salesforce/schema/Case.Subject';

@wire(getRecord, { recordId: '$recordId', fields: [SUBJECT_FIELD] })
wiredCase;

get subject() {
  return getFieldValue(this.wiredCase.data, SUBJECT_FIELD);
}
```

Reactive parameters prefixed with `$` cause provisioning when the value changes. A wire result has data or error states; render both deliberately.

## Apex calls

Cacheable read methods can be wired. Imperative Apex suits user-initiated mutations and conditional calls. Apex must enforce its security contract; LWC cannot repair overprivileged server results.

After a mutation, refresh the relevant wire or notify supported record APIs according to documented mechanisms. Avoid broad refreshes that hide unclear ownership.

> **Common mistake:** Calling Apex for a basic record form and rebuilding validation, caching, and permission behavior already available in base components.

Race conditions occur when parameters change quickly. Ignore stale imperative results and disable duplicate submit actions while a mutation is pending.

> **Field note:** Choose data access per use case: standard record experience first, custom Apex only for a clear capability gap.

## Summary

Use LDS/UI API for standard data access and Apex for purposeful orchestration. Model loading, data, empty, and error states and refresh only the cache owner that changed.

## References

- [Data Guidelines](https://developer.salesforce.com/docs/platform/lwc/guide/data-guideline.html)
- [Wire Apex Methods](https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method)
