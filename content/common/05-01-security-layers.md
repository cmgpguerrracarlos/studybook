---
id: common05-01
slug: salesforce-security-layers
title: Salesforce Security Layers
summary: Apply organization, object, field, record, and session controls as defense in depth.
module: security-automation-limits
moduleTitle: Security Layers, Automation Choices, and Shared Platform Limits
track: common
level: beginner
order: 1
objectives: [Identify security layers, Explain least privilege, Distinguish visibility from authorization]
prerequisites: [common01-02]
tags: [security, least-privilege, authorization]
certifications: [Platform Administrator, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Data Security
    url: https://trailhead.salesforce.com/content/learn/modules/data_security
---

# Salesforce Security Layers

Security is defense in depth. Organization controls govern login and sessions. Object permissions govern operations, field permissions govern attributes, and sharing governs records. Apex and integrations must preserve those decisions.

Grant a baseline through minimal profiles and add capabilities with permission sets and permission-set groups. Start record access restrictive, then open it through role hierarchy, sharing rules, teams, queues, or manual sharing according to policy.

> **Common mistake:** Hiding a field on a page and calling it secure. Layout visibility does not prevent API or report access.

Review privileged permissions, inactive users, integration identities, connected apps, and guest access. Test with representative minimal users.

> **Field note:** Document why each access path exists and who reviews it.

## Scenario: a service agent updates Cases

Suppose an agent must read Account name and service tier, edit Case status, but never see Account credit data. The profile or base permission set grants login and basic app access. A service permission set grants Case Read and Edit, Account Read, and field access only to the fields used in the workflow. Organization-wide defaults and queue membership determine which Cases appear. A Lightning page may omit credit fields, but field-level security is the actual enforcement.

If an LWC calls Apex to update the Case, the Apex entry point must preserve the intended sharing, object, and field checks. Testing only through the standard record page is insufficient because APIs and automation can bypass page composition. Create a minimally privileged test user, attempt the permitted status update, then attempt to read or modify a protected Account field and verify denial without partial changes.

Authentication adds another boundary. A valid session proves identity, but session policy, MFA, login hours, network controls, and connected-app policy determine how that identity may enter. Authorization still decides what happens after entry.

Use Setup Audit Trail and appropriate monitoring to investigate administrative changes, but do not treat audit records as preventative controls. A quarterly access review should compare assigned permissions with current job responsibilities, identify unused privileged access, and remove access through a traceable process.

## Summary

Layer identity, object, field, and record controls and verify them at every entry point. Least privilege requires ongoing ownership and evidence.

## References

- [Data Security](https://trailhead.salesforce.com/content/learn/modules/data_security)
