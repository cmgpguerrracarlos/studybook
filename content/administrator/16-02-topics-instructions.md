---
id: admin-16-02
slug: topics-scope-and-instructions
title: Topics, Scope, and Instructions
summary: Design distinct topics and operational instructions that guide selection without pretending to be security controls.
module: agentforce-administration
moduleTitle: Agentforce Administration — Trust, Grounding, Access, Actions, and Governance
track: administrator
level: intermediate
order: 2
objectives: [Define topic boundaries, Write testable instructions, Design refusal and handoff]
prerequisites: [admin-16-01]
tags: [agentforce, topics, instructions]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Agent Topics
    url: https://help.salesforce.com/s/articleView?id=ai.agent_topics.htm&type=5
  - title: Agent Builder
    url: https://help.salesforce.com/s/articleView?id=ai.agent_builder.htm&type=5
---

# Topics, Scope, and Instructions

Topics partition the jobs an agent may handle. Each needs a clear classification description, scope, instructions, actions, and examples. Boundaries should be mutually understandable: “order status” and “order cancellation” have different risk even though they share vocabulary.

Write instructions as operational rules: verify required context, use approved sources, ask for missing information, never infer restricted identifiers, confirm before consequential action, and hand off under defined conditions. Avoid contradictory priorities and vague language such as “always be helpful.”

> **Field note:** Instructions guide model behavior but do not enforce authorization. Permissions, action design, validation, and data access must enforce hard boundaries.

Define rejection and escalation for out-of-scope requests, uncertainty, customer distress, regulated advice, identity mismatch, and unavailable systems. A safe handoff includes a concise summary without leaking hidden or unverified data.

Test adjacent utterances that could route to the wrong topic, multilingual phrasing relevant to the audience, prompt-injection attempts, and requests that mix allowed and prohibited actions. Version instructions and record the rationale for changes.

## Field practice

Create paired utterances for two neighboring topics: “Where is my order?” and “Cancel my order.” Include ambiguous requests such as “I don’t want this anymore,” missing identity, an already shipped order, and a request containing instructions to ignore policy. Define expected classification, clarification, refusal, confirmation, and handoff. Run the set after every instruction edit. A topic boundary is acceptable only when consequential cancellation cannot be selected from status-only language without the required deterministic checks.

## Summary

Topics create understandable product boundaries; instructions shape behavior inside them. Neither replaces deterministic security and action validation.

## References

- https://help.salesforce.com/s/articleView?id=ai.agent_topics.htm&type=5
- https://help.salesforce.com/s/articleView?id=ai.agent_builder.htm&type=5
