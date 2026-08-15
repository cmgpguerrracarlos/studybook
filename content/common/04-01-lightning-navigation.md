---
id: common04-01
slug: lightning-experience-navigation
title: Lightning Experience Navigation
summary: Understand apps, navigation items, records, lists, search, and page context.
module: lightning-experience
moduleTitle: Lightning Experience, Navigation, Productivity, and Mobile Fundamentals
track: common
level: beginner
order: 1
objectives: [Navigate Lightning Experience, Explain app context, Use lists search and recent items]
prerequisites: [common02-01]
tags: [lightning-experience, navigation, apps, search]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Lightning Experience Basics
    url: https://trailhead.salesforce.com/content/learn/modules/lex_migration_introduction
---

# Lightning Experience Navigation

Lightning Experience organizes work into apps. An app supplies navigation items, branding, utilities, and access to related business capabilities. The App Launcher exposes apps available to the current user.

Navigation items may open objects, tabs, dashboards, or custom experiences. Object home pages provide list views, recent records, and actions; record pages provide details, related information, activity, and contextual components.

Global search spans accessible records and objects, while list views provide repeatable filtered work queues. Pin useful lists and define shared lists with clear ownership. Search and recents never override record access.

> **Common mistake:** Designing navigation as a copy of the object inventory. Users need a task-oriented path, not every available tab.

Breadcrumb-like context, page titles, consistent actions, and preserved filters reduce cognitive load. Test navigation with each persona because app, tab, object, and record access are separate layers.

Keyboard navigation and visible focus are essential. Custom components must not trap focus or replace meaningful links with clickable containers.

> **Field note:** Observe users completing a real task. Their backtracking and search behavior reveal better navigation priorities than stakeholder guesses.

## Summary

Lightning apps organize task-oriented navigation across objects, lists, records, and search. Design per persona, preserve context, and validate both access and keyboard use.

## References

- [Lightning Experience Basics](https://trailhead.salesforce.com/content/learn/modules/lex_migration_introduction)
