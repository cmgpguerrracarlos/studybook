---
id: admin-11-02
slug: queues-assignment-and-routing
title: Queues, Assignment, and Routing
summary: Route service work to the correct team with ordered rules, capacity awareness, and fallbacks.
module: service-cloud
moduleTitle: Service Cloud — Cases, Queues, Assignment, Escalation, Knowledge, and Entitlements
track: administrator
level: intermediate
order: 2
objectives: [Configure case assignment, Design queues and fallbacks, Monitor routing quality]
prerequisites: [admin-11-01]
tags: [queues, assignment-rules, routing]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Case Assignment Rules
    url: https://help.salesforce.com/s/articleView?id=sf.customize_casesassign.htm&type=5
  - title: Omni-Channel
    url: https://help.salesforce.com/s/articleView?id=sf.omnichannel_intro.htm&type=5
---

# Queues, Assignment, and Routing

Routing turns incoming demand into owned work. Case assignment rules evaluate ordered entries and assign a user or queue. Design mutually understandable criteria, put specific conditions before broad fallbacks, and provide a monitored default queue.

Queue membership determines who can take work, while sharing and object permissions still apply. Name queues by purpose, assign business owners, and review dormant members. Avoid routing to an individual when continuity requires team coverage.

Omni-Channel can route work according to supported routing models, presence, capacity, and skills. It needs operational definitions for capacity units, agent statuses, decline behavior, and fallback—not merely feature activation.

> **Field note:** Always test the “matches no rule” path. Unrouted work is usually discovered by an unhappy customer, not by Setup.

Test every intake channel because rule execution can depend on how records are created and caller options. Monitor time unowned, queue age, reassignments, declines, capacity saturation, and routing exceptions. Sample incorrectly routed cases and update the smallest responsible rule.

## Field practice

Build routing tests around capacity and failure, not only successful assignment. Send language-, product-, and severity-specific Cases to their expected queues, then remove a qualified agent’s presence and exhaust another agent’s capacity. Confirm whether work remains queued, reroutes, or reaches the monitored fallback. Measure time unowned and count repeated transfers. A daily exception report should identify Cases still owned by the fallback queue, the rule branch used, and the operational owner responsible for correction.

## Summary

Reliable routing combines ordered assignment, governed queues, capacity-aware distribution, and observable fallbacks across every creation channel.

## References

- https://help.salesforce.com/s/articleView?id=sf.customize_casesassign.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.omnichannel_intro.htm&type=5
