---
id: dev23-07
slug: agentforce-developer-extensions
title: Agentforce Developer Extensions
summary: Expose bounded actions and trusted data to agents while retaining deterministic authorization and audit controls.
module: integrations-and-delivery
moduleTitle: Integrations, APIs, Callouts, OAuth, Events, Packaging, CI/CD, and Agentforce Extensions
track: developer
level: advanced
order: 7
objectives: [Design narrow agent actions, Separate probabilistic reasoning from deterministic controls, Test safety and observability]
prerequisites: [dev18-06, dev23-02, dev23-04]
tags: [agentforce, ai, actions, security, governance]
certifications: [Platform Developer I]
contentType: release-specific
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Agentforce Developer Guide
    url: https://developer.salesforce.com/docs/einstein/genai/overview
  - title: Agentforce Actions
    url: https://developer.salesforce.com/docs/einstein/genai/guide/agent-actions.html
---

# Agentforce Developer Extensions

Agentforce can reason over instructions and invoke actions, but business authorization and data integrity remain deterministic platform responsibilities. Treat an agent as an untrusted orchestrator that may propose an action; Apex, Flow, and API boundaries must validate it.

## Design narrow actions

An action named `EscalateCase` with `caseId` and a constrained reason is safer than `ExecuteQuery` or `UpdateAnyRecord`. Define concise input descriptions, required fields, enumerated choices, and a structured response that distinguishes completed, denied, needs-confirmation, and failed.

```apex
public with sharing class EscalateCaseAction {
    public class Request {
        @InvocableVariable(required=true) public Id caseId;
        @InvocableVariable(required=true) public String reason;
    }

    @InvocableMethod(label='Escalate Case')
    public static List<ActionResult> execute(List<Request> requests) {
        return EscalationActionService.execute(requests);
    }
}
```

The service must bulkify, enforce sharing/CRUD/FLS, validate state transitions, and limit reason values or length. The snippet shows the adapter shape, not a complete action.

> **Common mistake:** Trusting prompt instructions to prevent unauthorized updates. Prompts guide model behavior; server controls enforce policy.

## Grounding and data minimization

Expose only data necessary for the task. Apply user access and record-sharing rules before data enters a prompt or action response. Avoid secrets, hidden fields, and excessive conversation logging. Define retention and audit ownership.

## Test and operate

Test deterministic action code like any public API: valid, invalid, bulk, unauthorized, duplicate, and retry cases. Evaluate agent behavior with representative phrasing, ambiguity, missing data, prompt injection, and tool failure. Require confirmation for high-impact or irreversible operations.

Record correlation ID, actor, selected action, sanitized inputs, authorization result, and business outcome. Monitor denial rate, action failure, unintended repeat attempts, and human escalation.

> **Field note:** The safest agent capability has a small authority envelope, an idempotent operation, and a clear human recovery path.

## Summary

Agentforce extensions should expose narrow, typed actions backed by normal Salesforce security and business validation. Minimize grounding data, confirm high-impact operations, test adversarial behavior, and make every outcome auditable.

## References

- [Agentforce Developer Guide](https://developer.salesforce.com/docs/einstein/genai/overview)
- [Agentforce Actions](https://developer.salesforce.com/docs/einstein/genai/guide/agent-actions.html)
