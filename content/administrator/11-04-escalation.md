---
id: admin-11-04
slug: escalation-and-service-levels
title: Escalation and Service Levels
summary: Configure escalation around business hours, ownership, notifications, and recoverable operational actions.
module: service-cloud
moduleTitle: Service Cloud — Cases, Queues, Assignment, Escalation, Knowledge, and Entitlements
track: administrator
level: intermediate
order: 4
objectives: [Define escalation criteria, Configure time-aware actions, Prevent noisy escalation]
prerequisites: [admin-11-01]
tags: [escalation, sla, business-hours]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Case Escalation Rules
    url: https://help.salesforce.com/s/articleView?id=sf.customize_casesesc.htm&type=5
  - title: Business Hours
    url: https://help.salesforce.com/s/articleView?id=sf.customize_supporthours.htm&type=5
---

# Escalation and Service Levels

Escalation is an operational response to risk, not merely an email. Define which Cases qualify, when the clock starts, which business hours apply, what pauses it, who takes ownership, who is notified, and how escalation is acknowledged.

Case escalation rules evaluate criteria and age, then can reassign and notify. Use ordered, non-overlapping entries where possible. Configure business hours and holidays before relying on elapsed-time promises. Different customer tiers or products may require different service entitlements rather than an ever-growing rule.

> **Common mistake:** Sending repeated alerts without changing ownership or providing an action. Alert fatigue hides the genuinely urgent case.

Test boundary times, weekends, holidays, reopened cases, status changes, queue ownership, and users who are absent or inactive. Confirm email deliverability and the security of message content. Provide a dashboard of near-breach and breached work so supervisors do not depend on email alone.

Review whether escalation addresses root causes. Repeated breaches in one category may indicate staffing, knowledge, routing, or product quality problems. Track acknowledgment and resolution after escalation, not just rule execution.

## Field practice

Create a Case five minutes before business-hours close and calculate its expected escalation timestamp across a holiday. Change its status to a documented paused state, resume it, transfer it to another queue, and confirm the clock and actions match the service contract. Validate warning and breach notifications with recipients absent. The operational dashboard should show the Case before breach, assigned owner, remaining business time, escalation action, and acknowledgement so supervisors can intervene without depending on email delivery.

## Summary

Effective escalation combines a reliable clock with accountable ownership and an actionable response. Monitor the process as a service control, not a notification feature.

## References

- https://help.salesforce.com/s/articleView?id=sf.customize_casesesc.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.customize_supporthours.htm&type=5
