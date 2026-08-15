---
id: dev20-01
slug: governor-limits-as-design-constraints
title: Governor Limits as Design Constraints
summary: Reason about shared transaction resources instead of treating limits as late-stage errors.
module: scale-and-async
moduleTitle: Governor Limits, Bulkification, Asynchronous Apex, and Large-Data Patterns
track: developer
level: beginner
order: 1
objectives: [Explain why governor limits exist, Measure transaction consumption, Design with resource budgets]
prerequisites: [dev18-01]
tags: [governor-limits, apex, multitenancy, performance]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Apex Governor Limits
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm
---

# Governor Limits as Design Constraints

Salesforce is multitenant, so Apex transactions receive bounded resources. Limits cover SOQL and DML statements, returned rows, CPU time, heap, callouts, and asynchronous work. Exact values depend on context and release; consult the current limit table rather than hard-coding assumptions.

## The whole transaction pays

A controller can call a service that updates records, fires triggers, runs flows, and invokes managed code. All contribute to shared counters. Optimizing only the visible class misses the composed transaction.

```apex
System.debug('Queries: ' + Limits.getQueries() + '/' + Limits.getLimitQueries());
System.debug('CPU ms: ' + Limits.getCpuTime() + '/' + Limits.getLimitCpuTime());
```

Limit methods help targeted diagnostics and tests. Do not flood production logs or branch business behavior around exact remaining counts.

## Budget by shape

Ask how each resource grows with input size. One query plus one DML statement for 200 records scales better than one of each per record. A nested loop over two record lists can exhaust CPU even without extra queries. Selecting unused large text fields grows heap.

> **Common mistake:** Moving a limit-prone method to async without changing its algorithm. Async transactions have different budgets, not unlimited resources.

## Exceptions

Many limit exceptions cannot be caught usefully because the transaction has exhausted a fundamental resource. Prevention, volume tests, and observability are the response. Split work at a durable boundary when one transaction cannot safely contain it.

> **Field note:** Include automation owned by administrators in performance tests. Flow and Apex are one runtime from the transaction's perspective.

## Summary

Governor limits are architectural constraints for fair multitenancy. Model resource growth, measure composed transactions, and choose boundaries before input volume makes failure inevitable.

## References

- [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm)
