---
id: common02-07
slug: end-to-end-business-process-design
title: End-to-End Business Process Design
summary: Translate a cross-team customer journey into states, ownership, automation, controls, and measurement.
module: crm-and-business-processes
moduleTitle: CRM Concepts, Standard Objects, and Business Processes
track: common
level: advanced
order: 7
objectives: [Map an end-to-end process, Assign authoritative state, Design exceptions and metrics]
prerequisites: [common02-03, common02-04, common02-05]
tags: [business-process, journey, governance, metrics]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Well-Architected Easy
    url: https://architect.salesforce.com/well-architected/easy
---

# End-to-End Business Process Design

An end-to-end process crosses objects and teams. A campaign response may become a Lead, Contact, Opportunity, order in an external system, and later a Case. The design must preserve identity, ownership, state, and failure recovery across those transitions.

## Map before automating

List actors, trigger, entry criteria, states, decisions, handoffs, data created, external systems, exit outcomes, and exceptions. Assign one authoritative system and field for each decision-driving fact. Decide whether each transition is user initiated, scheduled, event driven, or derived.

| Concern | Design question |
|---|---|
| Identity | How is the same customer matched across stages? |
| Ownership | Who must act now and who is accountable? |
| State | Which record is authoritative? |
| Failure | Can work retry without duplication? |
| Evidence | Which metric proves the intended outcome? |

> **Common mistake:** Automating the happy-path diagram without queues for incomplete data, rejected integration, duplicate identity, or human exception.

## Controls and measurement

Use validation for local invariants, Flow for transparent orchestration, Apex for complex bounded transactions, and events or APIs for system boundaries. Provide operators with error status, correlation ID, ownership, and recovery actions.

Measure stage duration and outcomes, not only activity volume. Segment metrics by source and exception to reveal where the process fails. Review security at every handoff; a downstream team should not receive broader customer data than its task needs.

> **Field note:** A process is complete only when failure and re-entry behavior are as explicit as the normal path.

## Summary

End-to-end design assigns identity, authority, ownership, transitions, exceptions, security, and evidence across objects and systems. Automate only after these contracts are clear.

## References

- [Salesforce Well-Architected: Easy](https://architect.salesforce.com/well-architected/easy)
