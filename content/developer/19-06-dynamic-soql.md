---
id: dev19-06
slug: safe-dynamic-soql
title: Safe Dynamic SOQL
summary: Build flexible queries with bind values, allowlisted identifiers, and bounded result shapes.
module: data-access
moduleTitle: SOQL, SOSL, DML, Data Access Security, and Dynamic Queries
track: developer
level: advanced
order: 6
objectives: [Identify when dynamic SOQL is justified, Prevent SOQL injection, Validate fields with describe metadata]
prerequisites: [dev19-01, dev18-06]
tags: [dynamic-soql, injection, security, describe]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Dynamic SOQL
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dynamic_soql.htm
  - title: SOQL Injection
    url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html
---

# Safe Dynamic SOQL

Dynamic SOQL is appropriate when query structure genuinely varies, such as an administrator-configured field set or an allowlisted sort option. It should not be the default for values that static SOQL can bind.

## Separate values from syntax

Use bind support for values. Identifiers such as field names cannot be treated as ordinary bind values, so map user choices to a server-owned allowlist.

```apex
Map<String, String> sorts = new Map<String, String>{
    'recent' => 'CreatedDate DESC',
    'name' => 'Name ASC'
};
String orderBy = sorts.get(sortChoice);
if (orderBy == null) orderBy = sorts.get('recent');

String query = 'SELECT Id, Name FROM Account ' +
               'WHERE Name LIKE :namePattern ORDER BY ' + orderBy + ' LIMIT 100';
List<SObject> rows = Database.query(query);
```

Exact binding APIs vary by Apex feature and version; use the current documented method. Escaping quotes can reduce one injection path but does not make arbitrary query fragments safe.

> **Common mistake:** Allowing the client to send a complete `WHERE` or `ORDER BY` clause. Validation becomes a parser problem and can expose fields or expensive query shapes.

## Validate metadata

For configuration-driven fields, use describe information to verify that the object and field exist and are accessible under the chosen security policy. Cache describe results per transaction. Still constrain the number of fields and relationship depth to protect heap and query cost.

Dynamic code should return a stable DTO. Consumers should not need to guess which fields were queried. For reporting-like output, return column descriptors plus sanitized cell values.

## Test adversarial input

Test quotes, wildcard characters, unexpected sort tokens, inaccessible fields, empty lists, very long text, and nonselective filters. Security tests should run as a minimal user.

> **Field note:** The safest dynamic query is often a small set of predeclared query shapes selected by an enum-like key.

## Summary

Dynamic SOQL provides structural flexibility at a security and complexity cost. Bind values, allowlist syntax, validate metadata and access, cap result shape, and test hostile input.

## References

- [Dynamic SOQL](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dynamic_soql.htm)
- [Secure Apex Classes](https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html)
