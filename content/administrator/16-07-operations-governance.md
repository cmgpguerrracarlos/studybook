---
id: admin-16-07
slug: agent-operations-and-governance
title: Agent Operations and Governance
summary: Operate agents through ownership, versioning, monitoring, incident response, cost controls, and retirement.
module: agentforce-administration
moduleTitle: Agentforce Administration — Trust, Grounding, Access, Actions, and Governance
track: administrator
level: advanced
order: 7
objectives: [Define AI governance roles, Monitor quality and risk, Run agent incidents and retirement]
prerequisites: [admin-16-06]
tags: [agentforce, operations, governance, monitoring]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Agentforce Overview
    url: https://help.salesforce.com/s/articleView?id=ai.agentforce.htm&type=5
  - title: Salesforce Well-Architected Trusted
    url: https://architect.salesforce.com/well-architected/trusted
---

# Agent Operations and Governance

Every production agent needs a product owner, technical owner, data/knowledge owners, security reviewer, operational support route, and business approver. Record purpose, audiences, channels, topics, sources, actions, licenses/consumption, version, risk class, and retirement condition.

Monitor task completion, handoff, refusal, unsupported answers, retrieval gaps, action success/failure, latency, user feedback, security events, and consumption. Aggregate metrics need sampled conversation review under privacy controls; averages can hide rare severe failures.

> **Common mistake:** Allowing instructions, sources, and actions to change independently without regression evaluation. The agent's behavior is the product of the whole configuration.

Use controlled promotion and version notes. Re-run the evaluation suite after model, prompt, topic, grounding, action, permission, or seasonal-release changes. Start with small audiences and reversible authority.

Incident response may require disabling a topic/action or agent, revoking access, preserving evidence, notifying affected owners, correcting data or instructions, retesting, and staged restoration. Avoid retaining more conversation data than necessary.

Review value and risk periodically. Retire agents that lack ownership, trustworthy grounding, sufficient use, acceptable quality, or compliant operation; remove their actions and access as part of retirement.

## Field practice

Run a monthly agent review using a versioned snapshot of topics, instructions, sources, actions, permission sets, channels, and evaluation score. Sample conversations from high-risk outcomes under privacy controls, inspect action denials and retries, and compare grounding gaps with Knowledge backlog. Exercise the kill switch for one nonproduction action and verify alerting and recovery. Assign owners and dates to corrections; if an agent lacks a current product owner or safe rollback, suspend expansion until governance is restored.

## Summary

Agent governance is lifecycle governance. Owned configuration, risk-weighted monitoring, regression evaluation, bounded incident response, and deliberate retirement keep autonomy accountable.

## References

- https://help.salesforce.com/s/articleView?id=ai.agentforce.htm&type=5
- https://architect.salesforce.com/well-architected/trusted
