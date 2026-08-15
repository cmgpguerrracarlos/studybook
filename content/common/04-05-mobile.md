---
id: common04-05
slug: salesforce-mobile-fundamentals
title: Salesforce Mobile Fundamentals
summary: Design focused mobile experiences for small screens, intermittent networks, and contextual work.
module: lightning-experience
moduleTitle: Lightning Experience, Navigation, Productivity, and Mobile Fundamentals
track: common
level: intermediate
order: 5
objectives: [Prioritize mobile tasks, Configure mobile actions and navigation, Test responsive custom components]
prerequisites: [common04-02]
tags: [mobile, responsive-design, actions, accessibility]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Mobile App
    url: https://trailhead.salesforce.com/content/learn/modules/salesforce1_mobile_app
---

# Salesforce Mobile Fundamentals

Mobile users work with limited screen space, touch input, variable networks, and situational attention. A desktop page that technically shrinks is not automatically a good mobile experience.

Prioritize tasks performed away from a desk: find a customer, review current status, log an interaction, update a stage, capture a photo where policy permits, or act on an approval. Put essential navigation and actions first.

> **Common mistake:** Exposing every desktop field and related list on mobile. Scrolling hides the decision and increases accidental edits.

Use supported mobile navigation, compact layouts, actions, and responsive Lightning components. Touch targets need adequate size; labels should remain visible; custom layouts must handle narrow widths and zoom. Avoid hover-only information.

Network interruption requires clear pending, success, and failure state. Do not claim offline behavior without testing the exact Salesforce feature and data path. Prevent duplicate submits after slow responses.

Mobile devices raise security concerns: session policy, device management, screenshots, downloaded files, and sensitive notifications. Apply organizational controls based on data classification and user context.

> **Field note:** Test on representative physical devices and roles, not only a resized desktop browser.

## Summary

Mobile design prioritizes contextual tasks, compact information, touch accessibility, network resilience, and device security. Validate actual devices and supported offline behavior.

## References

- [Salesforce Mobile App](https://trailhead.salesforce.com/content/learn/modules/salesforce1_mobile_app)
