---
id: admin-08-04
slug: lightning-page-composition
title: Lightning Page Composition
summary: Compose home, app, and record pages with reusable components and controlled activation.
module: lightning-app-builder
moduleTitle: Page Layouts, Lightning App Builder, Apps, Actions, and UI Customization
track: administrator
level: intermediate
order: 4
objectives: [Compose Lightning pages, Plan activation assignments, Balance relevance and performance]
prerequisites: [admin-08-03]
tags: [app-builder, lightning-pages, components]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Lightning App Builder
    url: https://help.salesforce.com/s/articleView?id=sf.app_builder_overview.htm&type=5
  - title: Activate Lightning Pages
    url: https://help.salesforce.com/s/articleView?id=sf.app_builder_pages_activation.htm&type=5
---

# Lightning Page Composition

Lightning App Builder creates app pages, home pages, and record pages from standard, custom, and managed components. Composition should prioritize decisions and actions, not maximize visible widgets.

Start with a task hierarchy. Put critical context and next actions near the top; move history and secondary analytics lower or into tabs. Tabs and accordions reduce initial clutter, but hidden information becomes less discoverable. Test whether users actually find it.

Activation can set organization defaults and target pages by app, record type, profile, and form factor. Prefer a small number of comprehensible rules. Keep an activation matrix, because debugging a page requires knowing which assignment won.

> **Field note:** Component visibility improves relevance but does not secure data. The component and underlying service must respect permissions and sharing.

Every component has performance cost. Avoid duplicate record-detail experiences, many report charts, or components that make slow network requests. Test realistic records and users, then use Lightning page analysis and browser observation to find bottlenecks.

Use consistent region patterns across objects so users build spatial memory. Provide empty-state guidance when a component has no data. Validate desktop and phone activation, focus order, headings, and zoom.

## Summary

Good Lightning pages surface the right context and action for a persona. Limit activation complexity, respect security boundaries, and test both performance and accessibility.

## References

- https://help.salesforce.com/s/articleView?id=sf.app_builder_overview.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.app_builder_pages_activation.htm&type=5
