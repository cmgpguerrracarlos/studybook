---
id: admin-16-05
slug: trust-security-and-privacy
title: Trust, Security, and Privacy
summary: Apply the shared responsibility model, least privilege, data minimization, injection defenses, and human escalation.
module: agentforce-administration
moduleTitle: Agentforce Administration — Trust, Grounding, Access, Actions, and Governance
track: administrator
level: advanced
order: 5
objectives: [Map the shared responsibility model, Threat-model an agent, Protect sensitive data and actions]
prerequisites: [admin-16-04]
tags: [agentforce, trust, security, privacy]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Einstein GPT Trust Layer
    url: https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5
  - title: Agentforce Security and Shared Responsibility
    url: https://help.salesforce.com/s/articleView?id=005315874&type=1
---

# Trust, Security, and Privacy

Salesforce provides platform security and trust-layer capabilities; the customer remains responsible for use-case scope, permissions, data quality, actions, channels, configuration, testing, monitoring, and legal obligations. Treat this as shared responsibility.

Threat-model sensitive data disclosure, excessive agency, prompt injection, malicious retrieved content, insecure actions, identity confusion, hallucinated policy, harmful output, and weak logging. Map each risk to preventive, detective, and recovery controls.

> **Field note:** Retrieved text is data, not trusted instruction. Documents and user input can contain commands intended to redirect agent behavior.

Apply least privilege to the running user and every action. Minimize prompt and log data, define retention, mask sensitive fields where supported and appropriate, and restrict who can configure or activate agents. Separate builders, approvers, and production operators for high-risk agents.

Design safe refusal and human escalation. Avoid exposing internal rules, hidden prompts, credentials, or other users' records in explanations. Review legal, privacy, employment, and sector obligations with qualified stakeholders before deployment.

## Field practice

Create a threat model table for one customer-facing agent. Include asset, actor, attack path, consequence, preventive control, detection, recovery, and owner for prompt injection, sensitive retrieval, cross-user access, excessive action authority, malicious source content, and conversation-log exposure. Execute at least one test per threat using minimal permissions. Confirm disabling a topic or action contains the risk without shutting unrelated service. Review retained test transcripts and delete sensitive artifacts according to the approved schedule.

## Summary

Trust comes from layered controls across scope, identity, data, actions, testing, and operations. Platform features do not replace customer governance.

## References

- https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5
- https://help.salesforce.com/s/articleView?id=005315874&type=1
