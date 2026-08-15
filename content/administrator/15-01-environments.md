---
id: admin-15-01
slug: environment-strategy
title: Environment Strategy
summary: Assign production and sandbox environments clear purposes, data policies, owners, and refresh practices.
module: deployment-governance
moduleTitle: Sandboxes, Deployment, Release Management, Monitoring, and Governance
track: administrator
level: beginner
order: 1
objectives: [Compare sandbox types, Design an environment path, Govern sandbox data]
prerequisites: []
tags: [sandboxes, environments, governance]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Sandboxes
    url: https://help.salesforce.com/s/articleView?id=sf.data_sandbox_environments.htm&type=5
  - title: Sandbox Types and Templates
    url: https://help.salesforce.com/s/articleView?id=sf.data_sandbox_types.htm&type=5
---

# Environment Strategy

An environment needs an explicit purpose: individual development, integration, quality assurance, user acceptance, training, performance, or release staging. Sandbox types vary in copied data, storage, refresh interval, and suitability; confirm current entitlements in the org.

Design a path that prevents unreviewed configuration from originating in production. Keep source control or equivalent metadata history as the durable change record. Define refresh owner, cadence, post-refresh tasks, integrations to disable, users to activate, and seed data.

> **Common mistake:** Refreshing a sandbox without preserving work or rotating endpoints and credentials. Refresh replaces the sandbox state.

Production data in sandboxes expands privacy exposure. Use templates, masking, or synthetic datasets according to risk. Prevent test email or integration traffic from reaching real customers. Add visible environment branding and safe endpoint configuration.

Track environment name, purpose, owner, source, last refresh, next planned refresh, release version, data classification, connected systems, and active work. Remove abandoned sandboxes and credentials.

## Field practice

After a sandbox refresh, execute a fixed post-refresh runbook: rename or brand the environment, restrict email deliverability, rotate or disable integration endpoints, restore approved test users, seed safe reference data, configure authentication, and validate scheduled jobs. Confirm production credentials and real customer addresses are absent. Record refresh source, completion time, operator, failures, and release version. A smoke test should prove login, representative save, Flow, integration stub, and report access before teams resume work.

## Summary

Environment strategy connects purpose, promotion path, data safety, refresh operations, and ownership. A sandbox is not safe merely because it is nonproduction.

## References

- https://help.salesforce.com/s/articleView?id=sf.data_sandbox_environments.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.data_sandbox_types.htm&type=5
