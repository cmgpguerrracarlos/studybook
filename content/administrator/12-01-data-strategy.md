---
id: admin-12-01
slug: data-management-strategy
title: Data Management Strategy
summary: Define ownership, quality dimensions, systems of record, retention, and operational controls.
module: data-management
moduleTitle: Data Import, Export, Quality, Deduplication, Backup, and Governance
track: administrator
level: beginner
order: 1
objectives: [Define data ownership, Measure quality, Establish lifecycle controls]
prerequisites: []
tags: [data-management, governance, quality]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Data Management
    url: https://trailhead.salesforce.com/content/learn/modules/lex_implementation_data_management
  - title: Data Classification
    url: https://help.salesforce.com/s/articleView?id=sf.customize_data_classification.htm&type=5
---

# Data Management Strategy

Data quality is fitness for a decision. Common dimensions are completeness, validity, uniqueness, consistency, timeliness, and accuracy. Not every field needs perfect completeness; prioritize data that drives customer commitments, security, automation, finance, or reporting.

Assign business owners to datasets and technical stewards to controls. Document source of truth, identifiers, integration direction, allowed values, sensitivity, retention, archival, and correction process. A field without ownership becomes nobody's responsibility when values drift.

> **Field note:** “Salesforce is the source of truth” must specify which object, fields, lifecycle stage, and downstream consumers.

Create a scorecard with rules that lead to action: duplicate rate, invalid addresses, records without owners, stale opportunities, unresolved integration errors, and required-field gaps. Use trends and accountable queues, not decorative dashboard percentages.

Data governance should approve new identifiers, picklists, collection of sensitive fields, mass updates, retention exceptions, and system-of-record changes. Minimize collection; every copied dataset expands exposure and cleanup work.

## Field practice

Choose one governed dataset, such as customer email, and document its complete lifecycle. Identify the authoritative system, Salesforce target field, validation and normalization, users allowed to read or edit, integrations that copy it, reports that expose it, retention period, and deletion propagation. Calculate completeness and invalid-format rates from a fixed population, then assign an exception queue. This exercise turns an abstract “data quality” objective into owned controls and exposes unmanaged copies that widen privacy risk.

## Summary

Data management is an operating discipline built on ownership, defined quality, lifecycle rules, and actionable monitoring—not a one-time cleanup project.

## References

- https://trailhead.salesforce.com/content/learn/modules/lex_implementation_data_management
- https://help.salesforce.com/s/articleView?id=sf.customize_data_classification.htm&type=5
