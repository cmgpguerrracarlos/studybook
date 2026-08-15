---
id: dev18-04
slug: trigger-design-and-context
title: Trigger Design and Context
summary: Build one thin trigger per object and route bulk context into testable handlers and services.
module: apex-language
moduleTitle: Apex Language, Object-Oriented Design, Services, Triggers, and Transactions
track: developer
level: intermediate
order: 4
objectives: [Use trigger context variables correctly, Separate trigger routing from business policy, Prevent recursion through idempotent design]
prerequisites: [dev18-03]
tags: [apex, triggers, bulkification, order-of-execution]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Apex Triggers
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm
  - title: Triggers and Order of Execution
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm
---

# Trigger Design and Context

Triggers respond to record DML. They run for collections even when a user edits one record, and they participate in a broader order of execution that can include validation, flows, assignment, rollups, and more automation.

## Context matters

Before triggers can change fields on `Trigger.new` without extra DML. After triggers are appropriate when record IDs or committed-looking relationships are required, but the records in `Trigger.new` are read-only. Delete contexts use `Trigger.old`; update contexts provide both maps.

```apex
trigger CaseTrigger on Case (before insert, before update, after update) {
    if (Trigger.isBefore) {
        CaseTriggerHandler.beforeSave(Trigger.new, Trigger.oldMap);
    }
    if (Trigger.isAfter && Trigger.isUpdate) {
        CaseTriggerHandler.afterUpdate(Trigger.newMap, Trigger.oldMap);
    }
}
```

Keep one trigger per object so routing order is visible. Put queries, policy, and cross-object work in handler or service classes.

## Detect meaningful changes

An update trigger may run when the field your behavior cares about did not change. Compare new and old values, collect relevant IDs, query once, then apply work.

```apex
for (Case current : newMap.values()) {
    Case previous = oldMap.get(current.Id);
    if (current.Status == 'Escalated' && previous.Status != 'Escalated') {
        escalatedIds.add(current.Id);
    }
}
```

This change detection also helps idempotence: if automation updates the record again, already-applied behavior should not repeat.

> **Common mistake:** A single static Boolean called `hasRun`. It can suppress legitimate work in later batches or re-entry paths within the same transaction.

## Bulk behavior

Never query or perform DML inside the record loop. Collect keys, query related records in sets, build updates, and issue DML once per logical operation. Remember that triggers can receive up to a platform-defined batch size and that other automation shares the same limits.

Trigger logic should cope with partial data and mixed record types. Add errors to specific records in a before context when the business rule should prevent save, but use clear messages and avoid duplicating declarative validation without a reason.

## Order of execution

Do not memorize order as a substitute for design. Document dependencies between Flow and Apex, avoid two automations owning the same field, and test the composed transaction. Workflow-related updates and after-save automation can cause additional evaluation.

> **Field note:** Assign one owner to each business invariant. If Flow sets priority and Apex also sets priority, the final value depends on execution detail instead of a clear policy.

## Summary

Triggers are bulk transaction entry points. Route context through one thin trigger, compare old and new values, query and DML outside loops, and design business behavior to be idempotent under repeated automation.

## References

- [Apex Triggers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm)
- [Order of Execution](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm)
