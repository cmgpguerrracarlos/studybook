---
id: admin-14-05
slug: analytics-folders-and-security
title: Analytics Folders and Security
summary: Govern report and dashboard discovery, editing, execution context, and sensitive exports.
module: reports-dashboards
moduleTitle: Reports, Report Types, Dashboards, Folders, and Analytics Security
track: administrator
level: advanced
order: 5
objectives: [Design folder access, Separate asset access from data access, Govern subscriptions and exports]
prerequisites: [admin-14-04]
tags: [folders, analytics-security, subscriptions]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Report and Dashboard Folders
    url: https://help.salesforce.com/s/articleView?id=sf.analytics_sharing.htm&type=5
  - title: Report Security
    url: https://help.salesforce.com/s/articleView?id=sf.reports_security.htm&type=5
---

# Analytics Folders and Security

Folder access determines who can view or manage the report/dashboard asset. Object, field, and record access determine what underlying data a user can retrieve. Dashboard running context adds another layer. Keep these concepts separate.

Organize folders by governed audience and lifecycle, not individual preference. Viewer access supports consumption; editor/manager access should be limited to curators. Use public groups or roles for maintainable sharing and review membership.

> **Common mistake:** Sharing a report folder and assuming users gain its data. They may open the report but see fewer rows—or an error—because data access remains restricted.

Assess subscriptions and scheduled emails as data distribution. Recipient, attachment, frequency, and forwarded content can extend exposure beyond interactive access. Govern export permissions and sensitive columns.

Inventory assets with owner, business purpose, certification status, folder, running user, last use, and retirement date. Remove personal-folder dependencies before owners leave. Test dashboards as representative viewers and verify field exposure.

## Field practice

Place a sensitive retention report in a controlled folder shared through a public group. Give one test user folder Viewer access but no field permission for the sensitive attribute, and another field permission but no folder access. Verify the first cannot retrieve the field and the second cannot discover the report asset. Then inspect subscriptions, dashboard running context, exports, and emailed attachments. Document all four distribution paths before certifying the report for operational use.

## Summary

Analytics security combines folder governance, user data access, dashboard context, and outbound distribution. Every layer needs an owner and review.

## References

- https://help.salesforce.com/s/articleView?id=sf.analytics_sharing.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.reports_security.htm&type=5
