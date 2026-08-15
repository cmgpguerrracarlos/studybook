---
id: dev23-03
slug: oauth-and-integration-identity
title: OAuth and Integration Identity
summary: Select an OAuth flow and permission model for human, server, and device clients.
module: integrations-and-delivery
moduleTitle: Integrations, APIs, Callouts, OAuth, Events, Packaging, CI/CD, and Agentforce Extensions
track: developer
level: advanced
order: 3
objectives: [Distinguish common OAuth flows, Protect tokens and keys, Design least-privilege integration users]
prerequisites: [dev17-02, dev23-01]
tags: [oauth, authentication, connected-apps, security]
certifications: [Platform Developer I]
contentType: release-specific
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: OAuth Authorization Flows
    url: https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flows.htm&type=5
  - title: Salesforce OAuth
    url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-intro.html
---

# OAuth and Integration Identity

OAuth delegates access without giving an application a user's password. The client receives a scoped token under policies configured in a connected app or external client app and the user's own permissions.

## Choose by client type

Authorization Code with PKCE suits interactive clients that can send the user through Salesforce authorization and must protect against code interception. Web-server flows suit confidential server applications that can protect a secret. JWT bearer flow supports headless server-to-server access using a signed assertion and pre-authorized user. Device flow supports devices with limited input. Use only currently supported flows and policies.

> **Common mistake:** Using a production administrator as the JWT subject because it avoids permission troubleshooting. A compromised key then grants an excessive blast radius.

## Token handling

Store refresh tokens, client secrets, and private keys in a managed secret store. Encrypt at rest, restrict log access, rotate keys, and revoke credentials during incident response. Validate the returned instance URL and use it for API calls instead of hard-coding a pod hostname.

Scope is only one layer. Assign a dedicated integration user the minimum object, field, record, and API access. Separate identities by system or trust boundary so revocation and audit are meaningful.

```shell
# In automation, read the private key from a protected secret file.
sf org login jwt --client-id "$SF_CLIENT_ID" --jwt-key-file "$SF_JWT_KEY_FILE" --username "$SF_USERNAME" --alias deployment
```

Environment variable names are illustrative; scripts must avoid echoing their values.

> **Field note:** Document who owns the client, where credentials live, token lifetime, approved users, scopes, and revocation procedure before go-live.

## Summary

Select OAuth flows from client capability and user interaction. Protect credential material, use dedicated least-privilege identities, and make rotation and revocation operational requirements.

## References

- [OAuth Authorization Flows](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_flows.htm&type=5)
- [OAuth Overview](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-intro.html)
