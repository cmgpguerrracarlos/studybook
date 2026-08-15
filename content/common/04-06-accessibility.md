---
id: common04-06
slug: accessible-salesforce-experiences
title: Accessible Salesforce Experiences
summary: Design semantic, keyboard-operable, perceivable, and recoverable Lightning workflows.
module: lightning-experience
moduleTitle: Lightning Experience, Navigation, Productivity, and Mobile Fundamentals
track: common
level: advanced
order: 6
objectives: [Identify accessibility foundations, Test keyboard and screen-reader behavior, Design accessible error recovery]
prerequisites: [common04-02, common04-05]
tags: [accessibility, keyboard, screen-reader, inclusive-design]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Accessibility
    url: https://www.salesforce.com/company/legal/508_accessibility/
---

# Accessible Salesforce Experiences

Accessibility lets people perceive, understand, navigate, and operate the application across visual, motor, auditory, and cognitive differences. Platform components help, but page composition and business workflow remain customer responsibilities.

Use semantic headings, real buttons and links, programmatic labels, meaningful alternative text, visible focus, sufficient contrast, and logical reading order. Do not communicate status by color alone. Support zoom and reflow without hiding actions.

> **Common mistake:** Adding ARIA to a clickable `div` instead of using a native button. Native semantics provide keyboard and assistive behavior with less risk.

Errors should identify the field, explain the correction, preserve entered data, and provide a summary when several fields fail. Loading and async completion need status communication that does not steal focus.

Test keyboard-only navigation, screen-reader names, focus after modal open and close, high contrast, zoom, mobile touch, empty state, validation, and server failure. Automated scanners find some issues but cannot judge workflow comprehension.

Content matters: concise labels, plain-language guidance, consistent terms, and alternatives to image-only instruction benefit all users.

> **Field note:** Include users with disabilities in research and acceptance; compliance checks cannot replace lived workflow evidence.

## Summary

Accessible Salesforce design combines semantic components, keyboard and focus behavior, perceivable status, clear recovery, and inclusive content. Test full tasks, not isolated controls.

## References

- [Salesforce Accessibility](https://www.salesforce.com/company/legal/508_accessibility/)
