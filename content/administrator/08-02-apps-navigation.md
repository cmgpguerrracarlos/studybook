---
id: admin-08-02
slug: apps-and-navigation
title: Apps and Navigation
summary: Build persona-focused Lightning apps with intentional navigation and utility behavior.
module: lightning-app-builder
moduleTitle: Page Layouts, Lightning App Builder, Apps, Actions, and UI Customization
track: administrator
level: beginner
order: 2
objectives: [Design persona navigation, Compare standard and console navigation, Govern app access]
prerequisites: [admin-08-01]
tags: [lightning-apps, navigation, utility-bar]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Lightning Apps
    url: https://help.salesforce.com/s/articleView?id=sf.apps_lightning_create.htm&type=5
  - title: Console Navigation
    url: https://help.salesforce.com/s/articleView?id=sf.console2_about.htm&type=5
---

# Apps and Navigation

A Lightning app is a curated workspace for a persona. It packages navigation items, branding, navigation style, utility items, and profile access. Do not create apps merely to mirror departments; create them when tasks, navigation, or working style genuinely differ.

Standard navigation suits sequential movement among tabs. Console navigation supports high-volume work with workspace tabs and subtabs, making it useful for service and certain sales operations. The utility bar can expose persistent tools such as history or notes, but every item consumes attention and screen space.

## Design from tasks

Interview users about their highest-frequency jobs. Order navigation around those jobs, not the Setup taxonomy. Keep rarely used objects discoverable through the App Launcher or “More” rather than crowding the primary list. Define a landing experience that helps users act, such as a relevant list or home page.

> **Field note:** App access does not grant object access. A visible navigation item can still fail when permissions are missing, and hiding a tab does not secure its records.

Pilot changes with representative screen sizes. Validate deep links, mobile behavior, keyboard navigation, console tab naming, and utility initialization. Measure whether common tasks require fewer transitions rather than relying on visual preference.

Document app owner, audience, profiles/permission sets, navigation rationale, and review date. Retire duplicate apps carefully after checking favorites, links, training materials, and embedded integrations.

## Summary

Apps organize work; permissions authorize it. Build navigation around frequent tasks, select navigation style deliberately, and control proliferation through ownership and review.

## References

- https://help.salesforce.com/s/articleView?id=sf.apps_lightning_create.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.console2_about.htm&type=5
