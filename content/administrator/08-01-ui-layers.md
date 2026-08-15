---
id: admin-08-01
slug: lightning-ui-layers
title: Lightning UI Layers
summary: Understand how apps, pages, layouts, compact layouts, and actions combine in Lightning Experience.
module: lightning-app-builder
moduleTitle: Page Layouts, Lightning App Builder, Apps, Actions, and UI Customization
track: administrator
level: beginner
order: 1
objectives: [Distinguish UI configuration layers, Select the correct customization tool, Diagnose visibility issues]
prerequisites: []
tags: [lightning, page-layouts, app-builder]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Lightning App Builder
    url: https://help.salesforce.com/s/articleView?id=sf.app_builder_overview.htm&type=5
  - title: Page Layouts
    url: https://help.salesforce.com/s/articleView?id=sf.customize_layoutoverview.htm&type=5
---

# Lightning UI Layers

Lightning Experience composes several layers. A Lightning app defines navigation and app-level branding. A Lightning page arranges components. A page layout controls fields, related lists, and many actions. A compact layout shapes highlights. Record types and profiles participate in assignments. Field-level security remains the actual field access control.

## Choose the right layer

If a field should be invisible everywhere, change field permission. If it should remain accessible but not clutter one persona's editing experience, adjust the page layout or Dynamic Forms visibility. If a team needs a focused workspace and navigation, configure an app. If a component should appear only for a condition, use component visibility—but treat it as presentation, not authorization.

> **Common mistake:** Editing the Lightning record page when the missing action is controlled by the page layout's action section.

Diagnose with a matrix: user profile and permission sets, app, record type, page activation assignment, page layout assignment, form-factor assignment, and record values. Use a representative user and record; administrator view is often misleading because it bypasses normal limitations.

Minimize layers. Multiple almost-identical pages create regression risk. Prefer reusable components and clear activation rules. Record every persona, page, layout, and form-factor assignment so support can explain the rendered result.

## Summary

Lightning UI behavior is the composition of distinct configuration layers. Apply a change at the layer that owns the behavior, and validate effective access separately from presentation.

## References

- https://help.salesforce.com/s/articleView?id=sf.app_builder_overview.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.customize_layoutoverview.htm&type=5
