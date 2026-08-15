---
id: admin-08-05
slug: actions-and-guided-work
title: Actions and Guided Work
summary: Choose quick actions, global actions, screen flows, and Path to guide users safely.
module: lightning-app-builder
moduleTitle: Page Layouts, Lightning App Builder, Apps, Actions, and UI Customization
track: administrator
level: intermediate
order: 5
objectives: [Choose an action type, Prepopulate safe defaults, Design guided transitions]
prerequisites: [admin-08-04]
tags: [actions, path, screen-flow]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Quick Actions
    url: https://help.salesforce.com/s/articleView?id=sf.actions_overview.htm&type=5
  - title: Salesforce Path
    url: https://help.salesforce.com/s/articleView?id=sf.path_overview.htm&type=5
---

# Actions and Guided Work

Actions shorten a business task. Object-specific actions can inherit context from the current record; global actions are available more broadly. A screen flow is appropriate when the task needs branching, multiple records, validation, or explanation. Path highlights stages and key fields but does not enforce transition rules.

## Match interaction to complexity

Use a quick action for a small, predictable write. Predefined values reduce effort, but users must understand what will be saved. Use a Flow when input depends on earlier answers or when errors require a guided recovery. For sensitive operations, confirm intent and show the result.

Action visibility and placement may be controlled by layout configuration, Dynamic Actions, component rules, and form factor. Test as the user. An action that is present but unauthorized produces frustration; an action that is hidden but callable elsewhere is not secured.

> **Common mistake:** Using Path to enforce a process. Validation rules, Flow, approvals, and permissions enforce; Path communicates and guides.

Design actions for idempotency where repeated submission is possible. Prevent duplicate child records with a unique key or explicit lookup. Provide meaningful success and failure messages. Capture ownership of each action and remove obsolete actions from layouts to keep the interface legible.

## Summary

Select actions according to task complexity, treat guidance separately from enforcement, and design repeated submissions and failures as first-class states.

## References

- https://help.salesforce.com/s/articleView?id=sf.actions_overview.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.path_overview.htm&type=5
