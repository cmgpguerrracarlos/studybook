---
id: admin-08-06
slug: dynamic-forms-and-actions
title: Dynamic Forms and Actions
summary: Apply conditional field, section, and action visibility without creating an untestable maze.
module: lightning-app-builder
moduleTitle: Page Layouts, Lightning App Builder, Apps, Actions, and UI Customization
track: administrator
level: advanced
order: 6
objectives: [Design conditional UI rules, Keep security separate, Test rule combinations]
prerequisites: [admin-08-05]
tags: [dynamic-forms, dynamic-actions, visibility]
certifications: [Platform Administrator, Platform App Builder]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Dynamic Forms
    url: https://help.salesforce.com/s/articleView?id=sf.dynamic_forms_overview.htm&type=5
  - title: Dynamic Actions
    url: https://help.salesforce.com/s/articleView?id=sf.dynamic_actions.htm&type=5
---

# Dynamic Forms and Actions

Dynamic Forms places fields and sections as Lightning components and applies visibility rules. Dynamic Actions can tailor record actions. They reduce layout proliferation when differences depend on record state or persona, but every rule adds a test branch.

Write a truth table before configuration. List relevant field values, permissions, device form factor, record type, and expected fields/actions. Prefer positive, readable criteria and avoid chains of duplicated rules. If visibility depends on a custom permission, document which permission set grants it.

> **Common mistake:** Hiding a field conditionally and assuming its value is protected. Field-level security remains mandatory.

Consider the edit lifecycle. A controlling value may change during editing while dependent fields appear only after save or refresh, depending on component behavior. Requiredness can become confusing if a required field is hidden. Validate create, clone, edit, inline edit, and mobile paths.

Use dynamic behavior to clarify work, not to surprise users. Important compliance data should not disappear without an understandable reason. Provide section headings and help text. Track rules in design documentation because the final page alone does not reveal every possible state.

## Summary

Dynamic UI can replace duplicate layouts when conditions are explicit. Model combinations, preserve independent security, and test transitions as well as static states.

## References

- https://help.salesforce.com/s/articleView?id=sf.dynamic_forms_overview.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.dynamic_actions.htm&type=5
