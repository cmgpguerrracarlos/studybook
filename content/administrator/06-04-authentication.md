---
id: admin-06-04
slug: authentication-and-session-controls
title: Authentication and Session Controls
summary: Configure login policy, MFA, session security, and trusted access without weakening identity assurance.
module: users-identity
moduleTitle: Company Settings, Licenses, Users, Authentication, and Identity
track: administrator
level: intermediate
order: 4
objectives: [Separate authentication from authorization, Apply MFA and session controls, Diagnose login failures methodically]
prerequisites: [admin-06-03]
tags: [authentication, mfa, sessions, login]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Multi-Factor Authentication
    url: https://help.salesforce.com/s/articleView?id=sf.security_mfa.htm&type=5
  - title: Session Security
    url: https://help.salesforce.com/s/articleView?id=sf.admin_sessions.htm&type=5
---

# Authentication and Session Controls

Authentication proves who is signing in; authorization determines what that identity may do. Keep the two investigations separate. A user who cannot authenticate needs login evidence, not broader object permissions.

## Layer the controls

Start with a supported MFA method or a single sign-on identity provider that satisfies Salesforce requirements. Then define session timeout, session security levels, login hours, IP restrictions, trusted networks, and connected-app policies based on risk. Profile IP ranges block attempts outside the range; network access entries primarily reduce identity-verification challenges and should not be mistaken for the same control.

Use **Login History** and identity-provider logs to diagnose failures. Read the status, source IP, application, login type, and timestamp. Confirm whether the attempt reached Salesforce, whether federation produced a valid assertion, and whether a session policy rejected it.

> **Common mistake:** Relaxing an org-wide policy to solve one user's login issue. Diagnose the failed layer and apply the narrowest correction.

## Recovery and high-risk access

Document how support verifies identity before resetting MFA methods or unlocking an account. Administrator resets are security events and should be auditable. Keep at least two independently protected administrators for continuity, but do not create shared emergency credentials. For privileged sessions, consider shorter timeouts and stronger step-up requirements.

Test authentication changes in a sandbox or with a limited pilot population. Preserve a known recovery path before modifying SSO settings, domain routing, or certificate configuration. Communicate cutover times and expected prompts.

## Summary

Secure authentication combines identity proof, MFA or trusted federation, and deliberate session policy. Troubleshooting should follow evidence from login to session without granting additional authorization.

## References

- https://help.salesforce.com/s/articleView?id=sf.security_mfa.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.admin_sessions.htm&type=5
