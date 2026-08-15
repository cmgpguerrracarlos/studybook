---
id: admin-13-02
slug: record-triggered-flow-patterns
title: Record-Triggered Flow Patterns
summary: Design selective, bulk-safe before-save and after-save automation with explicit recursion control.
module: flow-automation
moduleTitle: Flow, Approvals, and Declarative Automation — Patterns, Errors, Limits, and Testing
track: administrator
level: intermediate
order: 2
objectives: [Select before versus after save, Write selective entry criteria, Prevent recursion]
prerequisites: [admin-13-01]
tags: [record-triggered-flow, bulkification, recursion]
certifications: [Platform Administrator, Platform App Builder]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Record-Triggered Flows
    url: https://help.salesforce.com/s/articleView?id=sf.flow_concepts_trigger_record.htm&type=5
  - title: Flow Best Practices
    url: https://help.salesforce.com/s/articleView?id=sf.flow_prep_bestpractices.htm&type=5
---

# Record-Triggered Flow Patterns

Use before-save Flow to set fields on the triggering record without additional DML. Use after-save Flow when the record ID or committed relationship is needed, or when creating/updating related records and invoking actions.

Entry criteria should be selective and express transition intent. For update-triggered behavior, compare prior and current values so unrelated edits do not repeat work. Use `$Record__Prior` and “only when updated to meet conditions” where semantics fit.

```text
AND(
  {!$Record.Status__c} = "Approved",
  {!$Record__Prior.Status__c} <> "Approved"
)
```

> **Common mistake:** Placing Get Records or Update Records inside a loop. Collect IDs or records, perform bulk operations outside the loop, and test with batches.

Prevent recursion by designing idempotent outcomes and narrow transition conditions, not only a fragile checkbox. Decide ownership when several flows run on the same object; use trigger order and documented responsibilities.

Fault paths should preserve useful context without exposing sensitive data. Consider whether failure should block the transaction or be handled asynchronously. Test insert, update, bulk, no-op, re-entry, missing related data, and permission constraints.

## Field practice

Test an approval-status Flow with a mixed batch: newly approved records, already approved records edited elsewhere, records reverting from approved, records missing related data, and records whose related update fails validation. Assert that only the transition into Approved creates follow-up work and that retrying the transaction does not duplicate it. Use debug details to count queries and DML for the whole batch. This test exposes entry criteria, recursion, idempotency, and bulk defects simultaneously.

## Summary

Record-triggered Flow is safe when timing is intentional, criteria describe transitions, operations are bulk-aware, and repeated execution produces a stable result.

## References

- https://help.salesforce.com/s/articleView?id=sf.flow_concepts_trigger_record.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.flow_prep_bestpractices.htm&type=5
