---
id: admin-13-03
slug: screen-flow-experience-design
title: Screen Flow Experience Design
summary: Build accessible guided interactions with validation, resumability, security, and clear outcomes.
module: flow-automation
moduleTitle: Flow, Approvals, and Declarative Automation — Patterns, Errors, Limits, and Testing
track: administrator
level: intermediate
order: 3
objectives: [Design progressive screens, Validate inputs, Handle cancellation and failure]
prerequisites: [admin-13-01]
tags: [screen-flow, ux, validation]
certifications: [Platform Administrator, Platform App Builder]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Screen Flows
    url: https://help.salesforce.com/s/articleView?id=sf.flow_build_screen.htm&type=5
  - title: Flow Accessibility
    url: https://help.salesforce.com/s/articleView?id=sf.flow_screen_components.htm&type=5
---

# Screen Flow Experience Design

A screen flow should reduce cognitive load while preserving user control. Start with the task, required context, decisions, writes, success result, cancellation behavior, and recovery from partial failure.

Group related inputs, ask only what the current branch needs, use plain labels and help text, and show progress when the task is long. Validate close to the input and explain how to correct it. Use record choices selectively; unbounded queries make screens slow and hard to navigate.

> **Field note:** A technically successful Flow can still be inaccessible. Test keyboard order, labels, focus after errors, zoom, and assistive-technology announcements.

Decide whether writes occur only at the end or at checkpoints. If a later step fails after earlier DML, users need an intelligible recovery path. Avoid duplicate submissions with a stable business key or existing-record check.

Flow context and object/field permissions must match the intended trust model. Never expose sensitive information merely because a component can query it. Test embedded contexts such as actions, Lightning pages, utility bars, and Experience Cloud where relevant.

## Field practice

Prototype a three-screen customer escalation: identify the Case, collect a constrained reason, then review and confirm. Test keyboard-only operation, missing required context, back navigation, cancel, double submission, and a server validation error on the final write. Provide an existing-escalation check keyed by Case and active status. After failure, preserve safe user input and explain the correction; after success, show the created identifier and next owner rather than a generic completion message.

## Summary

Screen Flow is guided product design. Progressive disclosure, accessible validation, explicit transaction boundaries, and permission-aware testing determine quality.

## References

- https://help.salesforce.com/s/articleView?id=sf.flow_build_screen.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.flow_screen_components.htm&type=5
