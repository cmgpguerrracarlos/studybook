---
id: admin-06-05
slug: sso-domains-and-connected-apps
title: SSO, My Domain, and Connected Apps
summary: Govern federated login and OAuth clients through explicit trust boundaries and staged rollout.
module: users-identity
moduleTitle: Company Settings, Licenses, Users, Authentication, and Identity
track: administrator
level: advanced
order: 5
objectives: [Explain service-provider SSO flow, Govern connected-app access, Plan a recoverable identity rollout]
prerequisites: [admin-06-04]
tags: [sso, oauth, my-domain, connected-apps]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: My Domain
    url: https://help.salesforce.com/s/articleView?id=sf.domain_name_overview.htm&type=5
  - title: Connected Apps
    url: https://help.salesforce.com/s/articleView?id=sf.connected_app_overview.htm&type=5
---

# SSO, My Domain, and Connected Apps

**My Domain** gives an org a stable Salesforce login namespace and enables identity-dependent capabilities. In service-provider initiated SSO, a user reaches Salesforce, is redirected to the identity provider, authenticates, and returns with a signed assertion. In identity-provider initiated SSO, the flow begins in the external portal. Both require deliberate mapping from external identity to Salesforce user.

## Establish trust

For SAML, manage issuer, entity ID, endpoints, certificates, audience, subject identifier, and clock synchronization. For OAuth and OpenID Connect, govern client identity, redirect URIs, scopes, token policy, and permitted users. A connected app is a security boundary: broad scopes such as full access increase consequence if a token is compromised.

Choose **admin approved users are pre-authorized** when access must be controlled through permission sets. Review installed and connected apps, token usage, last-used dates, owners, scopes, and business purpose. Revoke unused access before removing an app.

> **Field note:** Certificate expiry is an availability risk. Record an owner and alerting date well before SSO or connected-app certificates expire.

## Rollout

Pilot with representative users and keep a documented Salesforce-login recovery route for authorized administrators. Test mobile clients, API integrations, deep links, logout behavior, inactive users, and just-in-time provisioning if enabled. Do not discover mapping errors during an all-user cutover.

Identity configuration changes should be versioned where metadata supports it, reviewed by security, and paired with an operational rollback. Logs from Salesforce and the identity provider are complementary; correlate them by timestamp and username.

## Summary

SSO reduces credential sprawl only when trust, mapping, certificates, recovery, and connected-app policy are actively governed.

## References

- https://help.salesforce.com/s/articleView?id=sf.domain_name_overview.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.connected_app_overview.htm&type=5
