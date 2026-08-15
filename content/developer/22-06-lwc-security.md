---
id: dev22-06
slug: lwc-security-and-accessibility
title: LWC Security and Accessibility
summary: Respect platform security boundaries while delivering keyboard, label, focus, and error behavior.
module: lightning-web-components
moduleTitle: "Lightning Web Components: Lifecycle, Composition, Data Access, Events, and Security"
track: developer
level: advanced
order: 6
objectives: [Explain Lightning Web Security boundaries, Prevent unsafe rendering, Build accessible interactions]
prerequisites: [dev22-04, dev22-05]
tags: [lwc, security, accessibility, lightning-web-security]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Lightning Web Security
    url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html
  - title: Accessibility
    url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-accessibility.html
---

# LWC Security and Accessibility

Lightning Web Security isolates component namespaces and controls access to browser APIs. It reduces classes of cross-component attacks, but application code must still validate inputs, enforce server authorization, and render content safely.

## Safe client behavior

Use template interpolation for text and approved base components. Avoid injecting arbitrary HTML. Treat URL parameters, message payloads, and Apex results as untrusted at boundaries. Client-side checks improve usability but never replace Apex CRUD, FLS, sharing, and input validation.

Third-party libraries should be necessary, reviewed, pinned, and loaded as approved static resources. Confirm compatibility with Lightning Web Security and do not weaken security settings to accommodate an abandoned library.

> **Common mistake:** Hiding a button and assuming the operation is protected. A caller can invoke the server method without that button.

## Accessible interactions

Prefer native elements and Lightning base components. Give inputs programmatic labels, preserve logical heading order, expose errors near fields and in an actionable summary, and maintain visible focus. Custom keyboard behavior must follow the established pattern for the widget type.

When a modal opens, place focus meaningfully; when it closes, return focus to the invoking control. Announce asynchronous status without stealing focus. Do not use color alone to communicate severity.

```html
<lightning-button
  label="Escalate case"
  onclick={handleEscalate}
  disabled={isSaving}>
</lightning-button>
```

The handler should prevent duplicate submission and surface both success and error outcomes.

> **Field note:** Test zoom, keyboard-only use, screen-reader naming, high contrast, loading, empty, and server-error states—not only the happy visual state.

## Summary

LWC security is layered across browser isolation, safe rendering, and server authorization. Accessibility is also end-to-end: semantics, keyboard, focus, status, and error recovery.

## References

- [Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html)
- [LWC Accessibility](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-accessibility.html)
