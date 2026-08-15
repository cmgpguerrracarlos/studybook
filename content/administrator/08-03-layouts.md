---
id: admin-08-03
slug: page-and-compact-layouts
title: Page and Compact Layouts
summary: Configure fields, related lists, actions, and highlights for efficient record work.
module: lightning-app-builder
moduleTitle: Page Layouts, Lightning App Builder, Apps, Actions, and UI Customization
track: administrator
level: intermediate
order: 3
objectives: [Design task-oriented layouts, Manage layout assignment, Use compact layouts effectively]
prerequisites: [admin-08-01]
tags: [page-layouts, compact-layouts, related-lists]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Page Layouts
    url: https://help.salesforce.com/s/articleView?id=sf.customize_layout.htm&type=5
  - title: Compact Layouts
    url: https://help.salesforce.com/s/articleView?id=sf.compact_layouts.htm&type=5
---

# Page and Compact Layouts

Page layouts organize record detail, edit experience, buttons, actions, and related lists. Compact layouts choose the key fields displayed in the highlights panel and mobile contexts. Both should make the next decision easier.

Group fields by task and meaning, not creation date. Place identifiers and status early, separate sensitive or rarely edited data, and remove obsolete fields. Related lists should expose columns and actions needed for the parent-record workflow. Excessive fields lengthen scanning, increase incomplete data, and make mobile use difficult.

Layout assignment uses profile and record type. Maintain an assignment matrix and minimize nearly identical layouts. When Dynamic Forms is used, decide whether field placement belongs in the Lightning page; avoid managing the same intent in two places without clear ownership.

> **Common mistake:** Marking a field read-only on the layout and calling it secure. API updates and other interfaces may still edit it when field permissions allow.

For compact layouts, select a small set of unambiguous, populated fields. Test records with long values and missing data. On mobile, the first fields carry disproportionate importance.

Before deployment, compare create, view, edit, clone, and inline-edit behavior for each assigned persona and record type. Verify actions and related lists, not only field placement.

## Summary

Layouts are workflow design surfaces. Keep them task-focused, control assignment complexity, and never substitute layout properties for field-level security.

## References

- https://help.salesforce.com/s/articleView?id=sf.customize_layout.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.compact_layouts.htm&type=5
