---
id: admin-15-06
slug: monitoring-and-incident-response
title: Monitoring and Incident Response
summary: Observe platform health, automation, integrations, limits, security events, and user-impacting failures.
module: deployment-governance
moduleTitle: Sandboxes, Deployment, Release Management, Monitoring, and Governance
track: administrator
level: advanced
order: 6
objectives: [Define service indicators, Build incident runbooks, Correlate platform evidence]
prerequisites: [admin-15-05]
tags: [monitoring, incidents, limits]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: System Overview
    url: https://help.salesforce.com/s/articleView?id=sf.system_overview.htm&type=5
  - title: Salesforce Trust
    url: https://status.salesforce.com/
---

# Monitoring and Incident Response

Monitor outcomes and leading indicators: failed logins, Flow errors, Apex jobs, integration failures, API consumption, storage, email delivery, queue backlog, certificate expiry, release updates, and critical business exceptions. Assign thresholds and owners.

System Overview and Setup pages reveal allocations and jobs; Salesforce Trust provides service status. Logs from identity providers, middleware, clients, and Salesforce must be correlated by time and identifier.

> **Field note:** An alert without an owner, severity, and action is noise. Every production alert needs a runbook.

An incident process covers detection, triage, severity, containment, evidence preservation, communication, remediation, validation, and retrospective. Freeze a user or deactivate harmful automation only when justified by scope; avoid broad changes that destroy diagnostic state.

Record start/end, impact, affected users/data, changes near onset, decisions, recovery, and follow-up controls. Measure detection and recovery time, repeated causes, and action completion—not just incident count.

## Field practice

Define an alert for failed record-triggered Flow interviews affecting Case creation. Set warning and critical thresholds from a normal baseline, name the on-call owner, link a runbook, and include flow/version, user, record, element, and correlation timestamp. Simulate one known validation failure and one unexpected system failure to verify classification and routing. The runbook should contain containment, evidence preservation, safe disablement criteria, replay procedure, communication template, and closure checks tied to customer impact.

## Summary

Operational monitoring connects technical signals to business impact. Owned thresholds, correlated evidence, and rehearsed response reduce both outage duration and unsafe improvisation.

## References

- https://help.salesforce.com/s/articleView?id=sf.system_overview.htm&type=5
- https://status.salesforce.com/
