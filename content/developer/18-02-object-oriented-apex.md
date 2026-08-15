---
id: dev18-02
slug: object-oriented-apex
title: Object-Oriented Apex Design
summary: Apply classes, interfaces, encapsulation, and dependency boundaries to maintainable Apex.
module: apex-language
moduleTitle: Apex Language, Object-Oriented Design, Services, Triggers, and Transactions
track: developer
level: intermediate
order: 2
objectives: [Design cohesive Apex classes, Use interfaces for replaceable behavior, Avoid static utility sprawl]
prerequisites: [dev18-01]
tags: [apex, object-oriented-design, interfaces, dependencies]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Classes Objects and Interfaces
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes.htm
  - title: Apex Access Modifiers
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_access_modifiers.htm
---

# Object-Oriented Apex Design

Object-oriented design is useful in Apex when it makes business policy explicit and dependencies replaceable. A large collection of static helpers may compile, but it usually hides ownership, spreads queries, and makes isolated testing difficult.

## Cohesion and encapsulation

A class should have a focused reason to change. Put case-priority policy in a policy object, orchestration in a service, and persistence queries in a selector or repository when that separation earns its cost. Keep implementation details `private`; expose the narrowest useful API.

```apex
public with sharing class CasePriorityPolicy {
    public Integer score(Case record, Account customer) {
        Integer result = record.IsEscalated ? 50 : 0;
        if (customer != null && customer.Rating == 'Hot') result += 25;
        return result;
    }
}
```

Names should express domain behavior. `CasePriorityPolicy.score` communicates more than `CaseUtil.calculate`.

## Interfaces and dependency injection

An interface defines behavior without forcing callers to know the implementation. Constructor injection makes a dependency explicit and enables a test double.

```apex
public interface NotificationGateway {
    void send(Set<Id> caseIds);
}

public with sharing class EscalationService {
    private NotificationGateway gateway;

    public EscalationService(NotificationGateway gateway) {
        this.gateway = gateway;
    }

    public void notify(Set<Id> caseIds) {
        if (!caseIds.isEmpty()) gateway.send(caseIds);
    }
}
```

A production factory can supply the callout-backed gateway while tests supply a recording fake. Do not add an interface for every two-line class; introduce boundaries where behavior varies or external effects need control.

> **Field note:** Dependency injection in Apex can be simple. Passing one collaborator through a constructor is often enough; a global service locator adds hidden state.

## Inheritance and sharing

Prefer composition when one object uses another. Use inheritance when the subtype truly satisfies the base contract. `virtual` and `abstract` enable extension; `override` makes the intention clear.

Class sharing declarations affect record-level access. Use explicit `with sharing`, `without sharing`, or `inherited sharing` according to the entry point's security contract. Sharing does not automatically enforce object and field permissions, which require separate handling.

## Static state

Static members live for the Apex transaction. A transaction cache can reduce repeated describe work, but mutable global state couples callers and tests. Trigger recursion flags based on one Boolean are especially fragile when multiple record batches or operations occur. Prefer idempotent logic and keyed tracking only where needed.

> **Common mistake:** Building “one class per layer” without a domain reason. Architecture is not the number of files; it is clarity about decisions, effects, and dependencies.

## Summary

Maintainable Apex uses cohesive classes, narrow visibility, explicit security posture, and interfaces at meaningful boundaries. Prefer composition and dependency injection, while treating static state as transaction-wide shared state.

## References

- [Apex Classes, Objects, and Interfaces](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes.htm)
- [Apex Access Modifiers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_access_modifiers.htm)
