---
id: dev18-06
slug: secure-apex-execution
title: Secure Apex Execution
summary: Enforce record, object, and field access at Apex entry points and data boundaries.
module: apex-language
moduleTitle: Apex Language, Object-Oriented Design, Services, Triggers, and Transactions
track: developer
level: advanced
order: 6
objectives: [Distinguish sharing from CRUD and FLS, Apply user-mode operations where appropriate, Review entry points for privilege escalation]
prerequisites: [dev18-03]
tags: [apex, security, sharing, crud, fls]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Secure Apex Classes
    url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html
  - title: Enforce User Mode for Database Operations
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_enforce_usermode.htm
---

# Secure Apex Execution

Apex generally runs with elevated system capabilities. Developers must decide where the current user's record sharing, object permissions, and field permissions are enforced. UI visibility is not a security control for server-side code.

## Three separate layers

Record-level access answers which rows a user may access. A class declared `with sharing` enforces sharing for queries and DML record access, subject to documented behavior. Object-level CRUD answers whether the user may read or update an object. Field-level security answers which fields are readable or updateable. Sharing does not enforce CRUD or FLS.

Declare sharing explicitly:

```apex
public with sharing class CaseSummaryController {
    @AuraEnabled(cacheable=true)
    public static List<Case> loadOpenCases() {
        return [
            SELECT Id, Subject, Status
            FROM Case
            WHERE Status != 'Closed'
            WITH USER_MODE
            ORDER BY CreatedDate DESC
            LIMIT 100
        ];
    }
}
```

User-mode data operations can enforce relevant user permissions and sharing at the operation. Verify exact syntax and behavior for the project's API version. `WITH SECURITY_ENFORCED` and `Security.stripInaccessible` support other designs, especially when graceful field stripping is preferable to a query exception.

## Select an enforcement contract

For user-facing controllers, honoring the invoking user's access is normally expected. Some system services legitimately perform privileged work, such as a tightly controlled reconciliation job. Document that exception, restrict the entry point, validate inputs, and return only data the caller may receive.

> **Common mistake:** Assuming `@AuraEnabled` makes a method safe because users need class access. Class access is only the door; the method must still enforce data authorization.

## Input and output

Use bind variables for SOQL values and allowlist any dynamic field names or sort directions. Never concatenate untrusted values into a query. Avoid returning whole sObjects when a DTO with approved fields expresses the UI contract. Do not expose exception details containing query text, credentials, or internal configuration.

```apex
String safeDirection = requestedDirection == 'ASC' ? 'ASC' : 'DESC';
// Field name must also come from an allowlist, not raw user input.
```

> **Field note:** Test security using a minimally privileged user and `System.runAs`. Positive administrator tests cannot reveal overexposure.

## Summary

Secure Apex treats sharing, CRUD, and FLS as distinct controls. State the privilege contract at every entry point, prefer user-mode enforcement for user-driven work, constrain dynamic behavior, and return only approved fields.

## References

- [Secure Apex Classes](https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html)
- [User-Mode Database Operations](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_enforce_usermode.htm)
