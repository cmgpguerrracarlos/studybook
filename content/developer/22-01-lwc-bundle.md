---
id: dev22-01
slug: lwc-component-bundle
title: Lightning Web Component Bundles
summary: Build a minimal component bundle and expose it intentionally to Lightning pages.
module: lightning-web-components
moduleTitle: "Lightning Web Components: Lifecycle, Composition, Data Access, Events, and Security"
track: developer
level: beginner
order: 1
objectives: [Identify bundle files, Bind template state, Configure component targets]
prerequisites: [dev17-03]
tags: [lwc, javascript, html, metadata]
certifications: [Platform Developer I, Platform App Builder]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Lightning Web Components Developer Guide
    url: https://developer.salesforce.com/docs/platform/lwc/guide
---

# Lightning Web Component Bundles

A Lightning Web Component bundle groups a custom element's template, JavaScript controller, optional CSS, tests, and metadata configuration. The folder and component name use lower camel case; markup references the component in kebab case.

```html
<template>
  <lightning-card title="Case summary">
    <p class="slds-var-p-around_medium">{message}</p>
  </lightning-card>
</template>
```

```javascript
import { LightningElement } from 'lwc';

export default class CaseSummary extends LightningElement {
  message = 'Select a case to begin.';
}
```

Public reactive properties use `@api`; most ordinary assigned fields used by the template are reactive without legacy decoration. Keep derived values in getters when computation is cheap and side-effect free.

## Exposure metadata

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>65.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__RecordPage</target>
    <target>lightning__AppPage</target>
  </targets>
</LightningComponentBundle>
```

The API version is illustrative and must match project policy. Expose only the targets the component supports, then declare target configuration for administrator-set properties where useful.

> **Common mistake:** Manipulating the global DOM. LWC uses component encapsulation; use template bindings, refs, and `this.template` APIs.

Use base Lightning components and SLDS utilities before creating custom controls. They bring platform behavior and accessibility, but you still need labels, meaningful state, and keyboard testing.

> **Field note:** A component should do one recognizable UI job. Split orchestration and reusable presentation only when their contracts are clear.

## Summary

An LWC bundle combines declarative template, reactive JavaScript, scoped styling, and deployment metadata. Bind state rather than editing DOM and expose only supported page targets.

## References

- [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide)
