---
id: admin-12-04
slug: matching-duplicate-and-merge
title: Matching, Duplicate, and Merge Management
summary: Detect and prevent duplicate identities while providing governed exception and merge paths.
module: data-management
moduleTitle: Data Import, Export, Quality, Deduplication, Backup, and Governance
track: administrator
level: intermediate
order: 4
objectives: [Design matching rules, Choose alert versus block, Govern merge and survivorship]
prerequisites: [admin-12-01]
tags: [duplicate-rules, matching-rules, merge]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Duplicate Management
    url: https://help.salesforce.com/s/articleView?id=sf.managing_duplicates_overview.htm&type=5
  - title: Matching Rules
    url: https://help.salesforce.com/s/articleView?id=sf.matching_rules.htm&type=5
---

# Matching, Duplicate, and Merge Management

Matching rules define how records are compared; duplicate rules decide when the comparison runs and whether to alert, report, or block. Design them from real identity data and acceptable false-positive/negative rates.

Normalize email, phone, company identifiers, and addresses where appropriate. Combine exact and fuzzy criteria carefully. A strict block protects data but can stop legitimate variants or integrations; an alert preserves flow but requires steward action.

> **Field note:** Duplicate prevention without a remediation queue merely moves the problem from creation to ignored warnings.

Test create, edit, lead conversion, import, API, and person/business scenarios. Define bypass only for tightly controlled integration or migration cases, and monitor its use. Duplicate jobs and reports can find existing issues where supported.

Merging requires survivorship rules: which record wins ownership, identifiers, contact details, relationships, activity history, consent, and integration keys. Export candidates before large cleanup. Downstream systems must learn the surviving Salesforce ID or maintain an alias mapping.

Measure duplicate creation rate, backlog, merge duration, false-positive appeals, and repeated sources. Fix upstream capture when one channel produces most duplicates.

## Field practice

Construct a matching evaluation set containing exact duplicates, nicknames, changed company names, shared household email, transposed phone digits, and legitimate records with similar names. Run the proposed matching rule and label false positives and false negatives. Choose alert or block from business cost, not preference. For a merge candidate, document the surviving owner, consent, external keys, relationships, and downstream ID alias. Re-run the evaluation after tuning so improved recall does not quietly damage precision.

## Summary

Duplicate control combines identity matching, proportional blocking, steward workflow, and documented survivorship. Measure quality and repair the source, not only the symptoms.

## References

- https://help.salesforce.com/s/articleView?id=sf.managing_duplicates_overview.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.matching_rules.htm&type=5
