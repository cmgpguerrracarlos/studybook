---
id: common04-02
slug: record-pages-layouts-and-actions
title: Record Pages, Layouts, and Actions
summary: Separate field layout, Lightning page composition, actions, and visibility controls.
module: lightning-experience
moduleTitle: Lightning Experience, Navigation, Productivity, and Mobile Fundamentals
track: common
level: intermediate
order: 2
objectives: [Distinguish page layout and Lightning page, Place actions intentionally, Explain visibility versus security]
prerequisites: [common04-01, common03-04]
tags: [record-pages, layouts, actions, dynamic-forms]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Lightning App Builder
    url: https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder
---

# Record Pages, Layouts, and Actions

Page layouts control fields, related lists, buttons, and action arrangements for supported experiences. Lightning record pages compose regions and components and can be assigned by app, record type, and profile. Dynamic Forms can place fields and sections directly with visibility rules on supported objects.

## Design for decisions

Put identity and current state first, next actions near the work, and secondary history below or behind tabs. Related lists should support a known task. Do not place every field “for completeness.”

Quick actions can create or update records with controlled fields. Global actions are not tied to one record context; object-specific actions can carry relationship context. Test defaults and automation together.

> **Common mistake:** Using component visibility as authorization. Hidden content may remain accessible through APIs, reports, or another page; permissions enforce security.

Assignments can produce different pages for personas and processes. Keep the matrix manageable and document fallback. Excess variants create inconsistent support and release testing.

Use standard components first for accessibility and platform consistency. Custom components need loading, empty, error, responsive, and keyboard states.

> **Field note:** Review a record page at realistic data density. Empty sample records hide scrolling, wrapping, and related-list problems.

## Summary

Page layouts, Lightning pages, Dynamic Forms, and actions solve different presentation concerns. Compose around decisions, minimize variants, and keep visibility separate from authorization.

## References

- [Lightning App Builder](https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder)
