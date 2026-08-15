---
id: admin-06-01
slug: org-identity-and-settings
title: Org Identity and Company Settings
summary: Establish the organization-level settings that shape identity, localization, storage, and operational behavior.
module: users-identity
moduleTitle: Company Settings, Licenses, Users, Authentication, and Identity
track: administrator
level: beginner
order: 1
objectives:
  - Distinguish organization identity from user identity
  - Audit company, locale, fiscal, and storage settings safely
  - Plan high-impact configuration changes
prerequisites: []
tags: [setup, company-settings, locale, fiscal-year]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Company Settings in Salesforce Help
    url: https://help.salesforce.com/s/articleView?id=sf.admin_company.htm&type=5
  - title: Salesforce Release Notes
    url: https://help.salesforce.com/s/articleView?id=release-notes.salesforce_release_notes.htm&type=5
---

# Org Identity and Company Settings

An org is both a data boundary and a configured business environment. Before changing objects or automation, an administrator should inventory the settings that influence every user: organization name and address, default locale, language, time zone, currencies, fiscal year, business hours, holidays, and storage. These values look administrative, but they affect reports, date calculations, opportunity forecasting, emails, and integrations.

## Read before writing

Start in **Setup → Company Information**. Record the organization ID, edition, instance, licenses, feature allocations, API request usage, and data/file storage. The organization ID is a durable technical identifier; never treat the displayed company name as one. Capture the current value, owner, reason, and rollback plan for every proposed change.

Locale controls formatting, not the stored meaning of a value. A date is rendered in the viewer's locale; a DateTime is stored consistently and displayed in the user's time zone. Corporate currency is different again: enabling multiple currencies introduces conversion rates and reporting implications. Fiscal-year changes can reshape forecasting periods, so schedule them as governed releases.

> **Field note:** Test time-zone, currency, and fiscal settings with representative reports and automations. A harmless-looking default can change visible results across the org.

## Operational checklist

Use a quarterly company-settings review:

1. Compare active license counts with purchased capacity.
2. Review storage growth and the largest data sources.
3. Confirm business hours and holidays before service-calendar changes.
4. Validate locale and currency requirements for new regions.
5. Record release-sensitive settings against the current Salesforce release.

Do not use a production org as a notebook. Document decisions outside Setup, validate in a sandbox when available, and deploy metadata through the team's controlled path.

## Summary

Company settings create the frame within which security, automation, reporting, and user experience operate. Audit broadly, change narrowly, and validate downstream behavior.

## References

- https://help.salesforce.com/s/articleView?id=sf.admin_company.htm&type=5
- https://help.salesforce.com/s/articleView?id=release-notes.salesforce_release_notes.htm&type=5
