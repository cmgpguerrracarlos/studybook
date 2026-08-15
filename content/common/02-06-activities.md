---
id: common02-06
slug: activities-and-collaboration
title: Activities and Customer Collaboration
summary: Use tasks, events, email context, files, and notes without turning Salesforce into an uncontrolled archive.
module: crm-and-business-processes
moduleTitle: CRM Concepts, Standard Objects, and Business Processes
track: common
level: intermediate
order: 6
objectives: [Distinguish tasks and events, Relate activities to people and work, Govern collaboration data]
prerequisites: [common02-02]
tags: [activities, tasks, events, collaboration]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Activities in Lightning Experience
    url: https://trailhead.salesforce.com/content/learn/modules/lex_migration_whatsnew/lex_migration_whatsnew_crm
---

# Activities and Customer Collaboration

Tasks represent work to do; Events represent scheduled time. Activities can relate to a person and to a business record such as an Account, Opportunity, or Case. They create continuity across teams when ownership and meaning are consistent.

## Capture useful context

An activity should answer what happened, with whom, for which business purpose, what follows, and who owns the next step. Subject conventions and controlled types can improve reporting, but excessive required fields make users avoid the system.

Calendar and email integrations introduce identity, privacy, retention, and sync-direction decisions. Define which content is captured, whether personal events are excluded, how duplicates are handled, and what happens when a user leaves.

> **Common mistake:** Logging every message body and attachment “just in case.” More content increases storage, legal discovery, privacy, and access risk.

## Files and notes

Salesforce Files can be shared with records and users; access may extend beyond the record relationship depending on configuration. Review file visibility separately. Use structured fields for facts needed in automation and reporting; do not bury key decisions in free text.

Activities can drive reminders and dashboards, but they should not be used as an unofficial status machine when the business record needs explicit state.

> **Field note:** Retention and access policies should apply to activity content just as they apply to customer records.

## Summary

Activities preserve actionable interaction history. Capture the minimum useful context, govern synchronized content, review file access, and store decision-driving facts in structured fields.

## References

- [Lightning Experience CRM Features](https://trailhead.salesforce.com/content/learn/modules/lex_migration_whatsnew/lex_migration_whatsnew_crm)
