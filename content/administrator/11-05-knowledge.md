---
id: admin-11-05
slug: knowledge-management
title: Knowledge Management
summary: Build a governed knowledge lifecycle for authoring, review, visibility, search, and retirement.
module: service-cloud
moduleTitle: Service Cloud — Cases, Queues, Assignment, Escalation, Knowledge, and Entitlements
track: administrator
level: intermediate
order: 5
objectives: [Design article lifecycle, Configure visibility and data categories, Measure knowledge usefulness]
prerequisites: [admin-11-03]
tags: [knowledge, articles, data-categories]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Salesforce Knowledge
    url: https://help.salesforce.com/s/articleView?id=sf.knowledge_whatis.htm&type=5
  - title: Knowledge Data Categories
    url: https://help.salesforce.com/s/articleView?id=sf.knowledge_categories.htm&type=5
---

# Knowledge Management

Knowledge is a product with a lifecycle: identify need, draft, review, publish, use, measure, update, and retire. Assign article owners and reviewers, define freshness intervals, and separate internal troubleshooting from customer-safe guidance.

Record types and fields structure article variants. Channels and permissions govern visibility. Data categories can support classification, filtering, and access, but category design must be stable and owned. A deep, inconsistent tree damages search and maintenance.

> **Field note:** Publishing is not the finish line. An article without feedback, usage, and review ownership becomes a future source of misinformation.

Write titles in the user's language, put resolution steps early, state prerequisites and scope, and include verification and rollback where relevant. Avoid screenshots for information that changes frequently unless a visual is essential.

Measure search terms with no useful result, article views, case attachment, helpfulness, deflection where meaningful, age, and overdue review. Treat low use carefully: it may mean the issue is rare, the article is unfindable, or content is not trusted.

## Field practice

Select one high-volume Case reason and trace ten user searches that should find its article. Test exact terminology, customer language, abbreviations, and common misspellings. Confirm the article’s data category and channel prevent external users from seeing internal diagnostics. Record whether agents attach or cite it and whether the Case reopens. If retrieval fails, change title, summary, headings, synonyms, or category deliberately, then rerun the same search set to measure the improvement.

## Summary

Knowledge quality depends on governed ownership, appropriate visibility, findable structure, measurable use, and timely retirement.

## References

- https://help.salesforce.com/s/articleView?id=sf.knowledge_whatis.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.knowledge_categories.htm&type=5
