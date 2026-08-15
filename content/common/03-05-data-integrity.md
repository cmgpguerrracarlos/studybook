---
id: common03-05
slug: validation-and-data-integrity
title: Validation and Data Integrity
summary: Enforce trustworthy records with validation, uniqueness, matching, and well-timed requirements.
module: data-modeling
moduleTitle: Data Modeling, Relationships, Schema Design, and Data Integrity
track: common
level: intermediate
order: 5
objectives: [Design validation rules, Define uniqueness and duplicate policy, Balance integrity with staged knowledge]
prerequisites: [common03-03]
tags: [validation-rules, data-quality, duplicates, integrity]
certifications: [Platform Administrator, Platform App Builder, Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Validation Rules
    url: https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&type=5
---

# Validation and Data Integrity

Integrity means records remain valid for business decisions under UI entry, imports, APIs, automation, and concurrency. Page-level requiredness alone does not protect all channels.

Validation rules reject records that violate a local condition. Write the formula for the invalid state and provide an actionable message.

```text
AND(
  ISPICKVAL(StageName, "Closed Won"),
  ISBLANK(Contract_Start_Date__c)
)
```

The rule expresses that a won Opportunity requires a contract start date. Confirm that integrations and historical migrations can supply or intentionally bypass the condition through a governed process.

> **Common mistake:** Making every desired field universally required. Users enter guesses, and bad data appears complete.

Use unique external IDs for durable integration identity. Matching and duplicate rules detect probabilistic duplicates based on names, email, addresses, or other attributes. Define whether to block, warn, merge, or queue for stewardship.

Cross-record invariants may require Flow or Apex, and concurrency can demand unique keys or locking. Avoid duplicating the same rule in UI, Flow, and Apex unless one canonical service defines it.

Monitor completeness, validity, uniqueness, consistency, timeliness, and ownership. Quality dashboards need accountable owners and remediation workflows.

> **Field note:** Require a fact at the earliest stage where a responsible person can know it accurately—not at the earliest technical opportunity.

## Summary

Protect integrity across all channels with appropriately timed validation, durable uniqueness, governed matching, and explicit remediation. Completeness without truth is not quality.

## References

- [Formula Operators and Functions](https://help.salesforce.com/s/articleView?id=platform.customize_functions.htm&type=5)
