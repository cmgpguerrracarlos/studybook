---
id: admin-14-04
slug: dashboard-decision-design
title: Dashboard Decision Design
summary: Create dashboards that communicate status, trend, target, exception, and action without misleading viewers.
module: reports-dashboards
moduleTitle: Reports, Report Types, Dashboards, Folders, and Analytics Security
track: administrator
level: intermediate
order: 4
objectives: [Select appropriate components, Define dashboard context, Design actionable drill-down]
prerequisites: [admin-14-02]
tags: [dashboards, visualization, kpi]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Dashboards
    url: https://help.salesforce.com/s/articleView?id=sf.dashboards.htm&type=5
  - title: Dynamic Dashboards
    url: https://help.salesforce.com/s/articleView?id=sf.dashboards_dynamic_overview.htm&type=5
---

# Dashboard Decision Design

A dashboard should answer: What happened? Compared with what? Where is intervention needed? What can the viewer inspect next? Use a small set of metrics with consistent filters and time boundaries.

Choose components by relationship. A metric shows one value; gauge compares with thresholds; line shows time; bar compares categories; table exposes exceptions. Avoid pie charts with many slices or gauges without governed targets.

Dashboards run as a specified user or, for dynamic dashboards, the logged-in viewer subject to feature limits. This decision affects visible data and risk. Display freshness and train users that component data reflects the latest refresh, not necessarily real time.

> **Field note:** Different source reports can use slightly different filters. Reconcile dashboard populations as a set, not one component at a time.

Provide drill-down to actionable records and name dashboards by audience and decision. Test empty states, large values, mobile layout, color independence, and restricted viewers. Assign an owner and review date.

## Field practice

Design an operational service dashboard with four questions: total backlog, trend by week, Cases by priority, and ten oldest actionable Cases. Give every component the same open-status and business-unit population, record its source report, and state refresh behavior. Test as both running user and intended viewer, including an empty business unit. Use color plus text or shape for severity. Confirm that each chart drills into records an accountable user can act on.

## Summary

Dashboards are decision interfaces. Govern metric definitions, running context, freshness, visual choice, and action paths.

## References

- https://help.salesforce.com/s/articleView?id=sf.dashboards.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.dashboards_dynamic_overview.htm&type=5
