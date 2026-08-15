---
id: dev19-07
slug: secure-data-access-layer
title: Building a Secure Data Access Layer
summary: Combine query shape, user permissions, selectors, and deterministic results in one reusable boundary.
module: data-access
moduleTitle: SOQL, SOSL, DML, Data Access Security, and Dynamic Queries
track: developer
level: advanced
order: 7
objectives: [Design selector contracts, Centralize stable query shapes, Preserve security without hiding service intent]
prerequisites: [dev19-03, dev19-05, dev19-06]
tags: [selectors, security, soql, architecture]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Selector Layer Pattern
    url: https://developer.salesforce.com/docs/atlas.en-us.apex_patterns_dsl.meta/apex_patterns_dsl/apex_patterns_dsl_selector.htm
  - title: Secure Apex Classes
    url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html
---

# Building a Secure Data Access Layer

A selector or repository centralizes reusable query shapes. It is valuable when several services need the same relationships, ordering, security posture, or large-volume behavior. It should not become a generic “query anything” gateway.

## Express intent

```apex
public with sharing class CaseSelector {
    public static List<Case> openByAccount(Set<Id> accountIds) {
        if (accountIds.isEmpty()) return new List<Case>();
        return [
            SELECT Id, Subject, Status, Priority, AccountId
            FROM Case
            WHERE AccountId IN :accountIds AND IsClosed = false
            WITH USER_MODE
            ORDER BY CreatedDate DESC
        ];
    }
}
```

The method name, field set, ordering, and user-mode behavior form a contract. The service decides why the query is needed; the selector knows how to retrieve it.

## Avoid abstraction leaks

Do not accept arbitrary field lists or raw filter strings. Provide purposeful parameters and bounded variants. If a caller needs a materially different shape, add a clearly named method. Returning a map keyed by the business lookup can eliminate repeated transformations in services.

> **Common mistake:** Hiding every SOQL statement behind one universal selector whose callers assemble fragments. It centralizes injection risk without centralizing intent.

## Security ownership

Decide whether the selector enforces user access or whether a privileged service owns that decision. Encode and document it consistently. A `with sharing` selector plus user-mode operation is appropriate for many interactive queries; a system reconciliation may require a separately named privileged selector with a restricted caller path.

## Test contracts

Test zero and many IDs, inaccessible records and fields, deterministic ordering, and realistic data distributions. Do not assert only the number of SOQL queries; assert returned shape and exclusion behavior. For critical selectors, validate query performance against representative volume.

> **Field note:** Keep selector results immutable by convention. Services may construct update records by ID instead of mutating query results shared across decisions.

## Summary

A secure data layer offers named, bounded, permission-aware query contracts. It reduces duplication while leaving business orchestration in services and prevents dynamic flexibility from becoming uncontrolled access.

## References

- [Selector Layer Pattern](https://developer.salesforce.com/docs/atlas.en-us.apex_patterns_dsl.meta/apex_patterns_dsl/apex_patterns_dsl_selector.htm)
- [Secure Apex Classes](https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html)
