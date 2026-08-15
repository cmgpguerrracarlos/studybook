---
id: dev20-05
slug: scheduled-apex-and-orchestration
title: Scheduled Apex and Async Orchestration
summary: Start recurring work safely without turning schedules into hidden workflow engines.
module: scale-and-async
moduleTitle: Governor Limits, Bulkification, Asynchronous Apex, and Large-Data Patterns
track: developer
level: advanced
order: 5
objectives: [Schedule recurring Apex, Prevent overlapping work, Separate scheduling from processing]
prerequisites: [dev20-03, dev20-04]
tags: [scheduled-apex, orchestration, async-apex, operations]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Scheduled Apex
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_scheduler.htm
---

# Scheduled Apex and Async Orchestration

Scheduled Apex invokes code at a configured time using a CRON expression. Keep the scheduled class thin: it should decide that work is due and delegate to a service, queueable, or batch job.

```apex
public class NightlyReconciliationSchedule implements Schedulable {
    public void execute(SchedulableContext context) {
        Database.executeBatch(new ReconcileAccountsBatch(), 100);
    }
}
```

The caller can schedule it with a reviewed expression and a descriptive job name. Time zone and daylight-saving expectations must be explicit.

## Control overlap

If one run lasts longer than its interval, two runs can update the same records. Use a durable run record, platform job inspection, or another appropriate lock to decline or defer overlap. The work itself should remain idempotent.

> **Common mistake:** Encoding a long business workflow as chains of scheduled jobs. Failures become hard to resume and timing becomes the only dependency mechanism.

## Capacity and ownership

Scheduled and async work consume org capacity shared with other applications. Inventory recurring jobs, their owner, cadence, typical duration, and response to failure. Deactivate obsolete schedules during deployments rather than leaving duplicate versions.

Use Custom Metadata for non-secret schedule policy when administrators need controlled configuration, but validate values and deploy schedule changes deliberately.

> **Field note:** A schedule is an operational interface. Include a manual rerun procedure and state how missed windows are handled.

## Summary

Scheduled Apex should trigger, not contain, substantial processing. Make timezone, overlap, idempotency, capacity, ownership, and rerun behavior part of the design.

## References

- [Scheduled Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_scheduler.htm)
