---
id: admin-16-04
slug: agent-actions-and-guardrails
title: Agent Actions and Guardrails
summary: Expose Flow, Apex, and API capabilities through narrow contracts, confirmation, idempotency, and auditable outcomes.
module: agentforce-administration
moduleTitle: Agentforce Administration — Trust, Grounding, Access, Actions, and Governance
track: administrator
level: advanced
order: 4
objectives: [Design narrow action contracts, Apply confirmation and validation, Prevent duplicate side effects]
prerequisites: [admin-16-03]
tags: [agentforce, actions, flow, guardrails]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Agent Actions
    url: https://help.salesforce.com/s/articleView?id=ai.agent_actions.htm&type=5
  - title: Agentforce Security
    url: https://help.salesforce.com/s/articleView?id=005315874&type=1
---

# Agent Actions and Guardrails

Actions give an agent real effects through approved capabilities such as Flow, Apex, or APIs. Design each as a narrow business operation with typed inputs, preconditions, permission model, validation, side effects, response, failure states, and audit evidence.

Prefer `Create follow-up task for this Case` over a generic `Update any record` action. Validate identifiers server-side and derive context from trusted session data where possible. For destructive, financial, external-message, or access-changing operations, require explicit confirmation and consider human approval.

> **Common mistake:** Relying on prompt instructions to stop unauthorized writes. Enforcement belongs in permissions and action implementation.

Make actions idempotent using a business key or request identifier so a retry does not create duplicate Cases, payments, emails, or tasks. Return structured outcomes the agent can explain: success identifier, validation problem, retryable system error, or authorization denial.

Limit the agent to the minimum action set for its topics. Test malformed inputs, missing context, prompt injection, repeated submission, partial downstream failure, revoked access, and cross-user record attempts. Log action selection and result without retaining unnecessary sensitive prompt content.

## Field practice

Threat-test an `EscalateCase` action with a valid Case, another user’s private Case, a closed Case, an invalid reason, an oversized reason, a repeated request ID, and a downstream timeout. Verify record sharing, CRUD/FLS, state validation, allowlisted reason, length limit, idempotency, and classified error response in server code. Require confirmation before reassignment and log actor, Case, action version, sanitized parameters, authorization result, and outcome. No prompt wording may bypass these deterministic checks.

## Summary

Safe actions are small, validated, permission-enforced, confirmable, idempotent, and observable. Natural-language instructions are guidance, never the final control.

## References

- https://help.salesforce.com/s/articleView?id=ai.agent_actions.htm&type=5
- https://help.salesforce.com/s/articleView?id=005315874&type=1
