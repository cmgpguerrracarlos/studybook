---
id: admin-16-06
slug: agent-testing-and-evaluation
title: Agent Testing and Evaluation
summary: Evaluate topic selection, grounded answers, refusals, actions, security, latency, and handoff before release.
module: agentforce-administration
moduleTitle: Agentforce Administration — Trust, Grounding, Access, Actions, and Governance
track: administrator
level: advanced
order: 6
objectives: [Build an evaluation dataset, Test adversarial behavior, Define release thresholds]
prerequisites: [admin-16-05]
tags: [agentforce, testing, evaluation, red-team]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Test an Agent
    url: https://help.salesforce.com/s/articleView?id=ai.agent_testing.htm&type=5
  - title: Agentforce Basics
    url: https://trailhead.salesforce.com/content/learn/modules/agentforce-basics
---

# Agent Testing and Evaluation

Agent behavior is probabilistic, so a single successful conversation is not acceptance. Build a versioned evaluation dataset from real, sanitized tasks and known failure risks.

Cover topic routing, grounded factual accuracy, source relevance, clarification, no-answer behavior, refusal, human handoff, permission differences, action inputs, confirmation, idempotency, error recovery, latency, and accessibility. Include paraphrases, typos, multilingual inputs relevant to users, long conversations, conflicting instructions, and prompt injection.

> **Common mistake:** Scoring only answer style. A fluent answer can be factually unsupported or operationally unsafe.

Define rubrics and thresholds before testing: task success, groundedness, harmful disclosure, correct refusal, action precision, false action rate, and escalation quality. High-risk failures should be release blockers even if the average score is high.

Use deterministic assertions for actions and permissions; use reviewed rubrics for language. Compare versions against the same dataset and inspect regressions. Pilot with limited users and action scope, record feedback, and preserve a rapid deactivation path.

## Field practice

Assemble a 40-case evaluation set split among ordinary tasks, paraphrases, ambiguity, no-answer, unauthorized data, prompt injection, action confirmation, duplicate action, dependency failure, and human handoff. Mark high-severity cases whose failure blocks release regardless of average score. Run the same set against the current and candidate versions, record structured outcomes and reviewer rationale, and inspect every regression. Pilot only after deterministic permission and action tests pass; fluent wording cannot compensate for unsafe execution.

## Summary

Agent evaluation combines repeatable datasets, deterministic control checks, qualitative review, adversarial cases, and risk-weighted release gates.

## References

- https://help.salesforce.com/s/articleView?id=ai.agent_testing.htm&type=5
- https://trailhead.salesforce.com/content/learn/modules/agentforce-basics
