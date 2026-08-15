---
id: dev19-02
slug: soql-relationship-queries
title: Relationship Queries
summary: Traverse parent and child relationships while controlling query shape and row volume.
module: data-access
moduleTitle: SOQL, SOSL, DML, Data Access Security, and Dynamic Queries
track: developer
level: intermediate
order: 2
objectives: [Query parent fields, Use child subqueries, Avoid hidden row and heap growth]
prerequisites: [dev19-01]
tags: [soql, relationships, subqueries, data-model]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Relationship Queries
    url: https://developer.salesforce.com/docs/platform/soql-sosl/guide/using-relationship-queries.html
---

# Relationship Queries

SOQL follows declared Salesforce relationships. Child-to-parent traversal uses dot notation; parent-to-child traversal uses a nested subquery and the relationship name.

## Child to parent

```soql
SELECT Id, Subject, Account.Name, Account.Owner.Name
FROM Case
WHERE Account.Industry = 'Manufacturing'
```

The relationship can be null, so Apex code must not assume `Account` exists. Custom relationships use `__r` in traversal, while the lookup field itself ends in `__c`.

## Parent to children

```soql
SELECT Id, Name,
       (SELECT Id, Subject, Status
        FROM Cases
        WHERE Status != 'Closed'
        ORDER BY CreatedDate DESC)
FROM Account
WHERE Id IN :accountIds
```

`Cases` is the child relationship name, not necessarily the object API name. Confirm custom child relationship names through describe metadata or Object Manager.

> **Common mistake:** Loading every child record for every parent because the subquery looks like one query. Returned child rows still count toward resource use and can exhaust heap.

## Semi-joins and anti-joins

Filter parents based on related records without loading those children:

```soql
SELECT Id, Name
FROM Account
WHERE Id IN (SELECT AccountId FROM Case WHERE IsClosed = false)
```

This semi-join answers existence. An anti-join with `NOT IN` answers absence, subject to supported relationship and query rules. These shapes are often clearer and more selective than querying everything and filtering in Apex.

## Shape around behavior

Use parent traversal when a small number of parent fields belongs to each result. Use a child subquery when bounded child collections are integral to the response. Use separate queries and maps when children are large, need independent paging, or are reused across behavior.

> **Field note:** Count the maximum parent rows and child rows your query can return. “One SOQL statement” is not synonymous with “cheap.”

## Summary

Relationship queries express model-aware traversal without arbitrary joins. Choose dot notation, subqueries, semi-joins, or separate mapped queries based on cardinality and the use case's result shape.

## References

- [Using Relationship Queries](https://developer.salesforce.com/docs/platform/soql-sosl/guide/using-relationship-queries.html)
