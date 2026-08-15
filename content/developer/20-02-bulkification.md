---
id: dev20-02
slug: bulkification-patterns
title: Bulkification Patterns
summary: Replace per-record work with collect-query-map-apply-save algorithms.
module: scale-and-async
moduleTitle: Governor Limits, Bulkification, Asynchronous Apex, and Large-Data Patterns
track: developer
level: intermediate
order: 2
objectives: [Bulkify queries and DML, Replace nested scans with maps, Preserve per-record outcomes]
prerequisites: [dev20-01, dev19-02]
tags: [bulkification, apex, collections, triggers]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Bulk Apex Triggers
    url: https://trailhead.salesforce.com/content/learn/modules/apex_triggers/apex_triggers_bulk
---

# Bulkification Patterns

Bulkification means the algorithm handles a collection with resource use that does not grow one database operation per record. It applies to controllers, invocable actions, imports, and async jobs—not only triggers.

## Collect, query, map, apply, save

```apex
Set<Id> accountIds = new Set<Id>();
for (Case item : cases) if (item.AccountId != null) accountIds.add(item.AccountId);

Map<Id, Account> accounts = new Map<Id, Account>([
    SELECT Id, Rating FROM Account WHERE Id IN :accountIds
]);

List<Case> updates = new List<Case>();
for (Case item : cases) {
    Account parent = accounts.get(item.AccountId);
    if (parent != null && parent.Rating == 'Hot') {
        updates.add(new Case(Id = item.Id, Priority = 'High'));
    }
}
update updates;
```

The algorithm uses one query and one DML statement. Maps make lookup close to constant time and avoid a nested scan.

> **Common mistake:** Moving DML outside the loop but leaving SOQL inside, or calling a helper inside the loop that secretly queries.

## Bulk contracts

Public services should accept `Set<Id>` or a record collection where multiple inputs are valid. Deduplicate keys, return early for empty inputs, and define partial-success behavior. Keep error association with the original input.

Bulk tests should use enough records to expose per-record queries and DML. Also test mixed conditions: records with null parents, records already processed, and failures among successes.

> **Field note:** Bulkification is end-to-end. A bulk trigger calling a single-record service 200 times remains non-bulkified.

## Summary

Collect keys, query once, index results, calculate in memory, and save collections. Give every layer a bulk contract and verify it with mixed, realistic batches.

## References

- [Bulk Apex Triggers](https://trailhead.salesforce.com/content/learn/modules/apex_triggers/apex_triggers_bulk)
