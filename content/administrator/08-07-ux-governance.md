---
id: admin-08-07
slug: lightning-ux-governance
title: Lightning UX Governance
summary: Establish reusable patterns, performance budgets, accessibility checks, and ownership for Lightning experiences.
module: lightning-app-builder
moduleTitle: Page Layouts, Lightning App Builder, Apps, Actions, and UI Customization
track: administrator
level: advanced
order: 7
objectives: [Create a UI inventory, Review accessibility and performance, Govern experience changes]
prerequisites: [admin-08-06]
tags: [ux, governance, accessibility, performance]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Lightning Experience Performance
    url: https://help.salesforce.com/s/articleView?id=sf.technical_requirements_rum.htm&type=5
  - title: Salesforce Accessibility
    url: https://www.salesforce.com/company/legal/508-accessibility/
---

# Lightning UX Governance

Without governance, apps, layouts, pages, and visibility rules multiply until no one can predict a user's experience. Governance supplies patterns and review gates without freezing useful improvement.

Maintain an inventory of apps, pages, layouts, actions, custom components, audiences, owners, and last review. Define reusable patterns for record headers, guidance, related information, destructive actions, and empty states. A new variation should state why an existing pattern cannot satisfy the need.

## Quality gate

Test representative personas, record types, data states, browsers, and phone form factors. Review keyboard access, visible focus, labels, heading structure, zoom, contrast, error identification, and screen-reader names. Performance testing should use realistic components and data—not only an empty admin record.

> **Field note:** Page load time is part of usability. A “helpful” page users avoid because it is slow has failed its purpose.

For every release, document affected assignments, screenshots, test evidence, analytics or user feedback, training impact, and rollback. Monitor support tickets and task completion after deployment. Remove old page assignments and actions rather than leaving hidden technical debt.

Use a design council for cross-team consistency, but give it service targets so reviews do not become bottlenecks. Small low-risk changes can follow a lightweight checklist; new custom components and high-traffic console pages require deeper review.

## Summary

UX governance makes Lightning predictable, accessible, and maintainable through inventory, shared patterns, evidence-based review, and retirement of obsolete variants.

## References

- https://help.salesforce.com/s/articleView?id=sf.technical_requirements_rum.htm&type=5
- https://www.salesforce.com/company/legal/508-accessibility/
