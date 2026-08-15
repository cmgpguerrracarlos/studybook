---
id: dev18-01
slug: apex-runtime-and-types
title: Apex Runtime and Type System
summary: Learn how Apex executes in transactions and how its type system models Salesforce records.
module: apex-language
moduleTitle: Apex Language, Object-Oriented Design, Services, Triggers, and Transactions
track: developer
level: beginner
order: 1
objectives: [Explain the Apex execution model, Use primitives collections and sObjects, Handle nulls and exceptions deliberately]
prerequisites: [dev17-07]
tags: [apex, types, transactions, collections]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Apex Developer Guide
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_intro.htm
  - title: Apex Data Types
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_data_types.htm
---

# Apex Runtime and Type System

Apex is a strongly typed, object-oriented language that runs on Salesforce servers. Code executes inside a transaction with shared governor limits. A trigger, service method, Flow-invocable action, and managed-package code can all contribute work to the same transaction, so a method cannot reason about resource use in isolation.

## Values and collections

Primitives include `Boolean`, `Integer`, `Long`, `Decimal`, `Date`, `Datetime`, `String`, and `Id`. Use `Decimal` for business arithmetic where base-ten precision matters. An `Id` can be 15 or 18 characters; do not infer object behavior from string prefixes when describe information or typed references are available.

Collections are essential for bulk work:

```apex
Set<Id> accountIds = new Set<Id>();
for (Contact contact : contacts) {
    if (contact.AccountId != null) {
        accountIds.add(contact.AccountId);
    }
}

Map<Id, Account> accountsById = new Map<Id, Account>([
    SELECT Id, Name FROM Account WHERE Id IN :accountIds
]);
```

A `List` preserves order and permits duplicates, a `Set` represents uniqueness, and a `Map` supports keyed lookup. Choosing correctly often removes nested loops.

## sObjects

An sObject is a record-shaped value. Static Apex uses concrete types such as `Account`; dynamic frameworks may use `SObject`, field tokens, and describe results. Query only fields the method needs. Accessing a field that was not selected can throw an exception.

```apex
Account account = new Account(Name = 'Northwind');
insert account;
System.debug(account.Id);
```

DML assigns an ID to a successfully inserted record. It does not make all in-memory fields reflect later automation; requery when the post-commit or database-derived value matters.

> **Common mistake:** Treating `null`, an empty string, and an empty collection as interchangeable. Define method contracts and normalize inputs at boundaries.

## Control flow and exceptions

Use guard clauses to keep valid behavior readable. Catch only exceptions you can translate, compensate for, or enrich. Swallowing an exception makes the transaction appear successful while business work is missing.

```apex
public static Decimal discount(Decimal amount, Decimal rate) {
    if (amount == null || rate == null) {
        throw new IllegalArgumentException('Amount and rate are required.');
    }
    return amount * rate;
}
```

Unhandled exceptions normally roll back the transaction's DML. Callouts and asynchronous boundaries have additional rules. Savepoints allow partial rollback but consume resources and should not replace sound transaction design.

> **Field note:** Make invalid states hard to represent. Validate required input once, use typed values internally, and return a clear result rather than a magic string.

## Summary

Apex combines familiar language constructs with a multitenant transaction model. Use typed sObjects, collection-based algorithms, explicit null contracts, and purposeful exception handling as the foundation for scalable code.

## References

- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_intro.htm)
- [Apex Data Types](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_data_types.htm)
