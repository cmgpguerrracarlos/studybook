---
id: admin-15-05
slug: testing-and-acceptance
title: Testing and Acceptance
summary: Build risk-based functional, security, regression, volume, and user-acceptance tests.
module: deployment-governance
moduleTitle: Sandboxes, Deployment, Release Management, Monitoring, and Governance
track: administrator
level: advanced
order: 5
objectives: [Create risk-based scenarios, Test positive and negative access, Define acceptance evidence]
prerequisites: [admin-15-03]
tags: [testing, uat, regression]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Test Changes
    url: https://help.salesforce.com/s/articleView?id=sf.deploy_test_deployments.htm&type=5
  - title: Well-Architected Resilient
    url: https://architect.salesforce.com/well-architected/resilient
---

# Testing and Acceptance

Testing demonstrates business behavior under realistic conditions. Derive scenarios from requirements and risk: happy path, boundaries, permission differences, invalid input, duplicates, bulk volume, concurrency, downstream failure, rollback, and accessibility.

Use named personas and realistic records. Administrator-only testing misses sharing, field security, app assignments, and ordinary error messages. Security tests require explicit denial cases.

> **Common mistake:** Asking users to “test everything.” Provide scenarios, expected results, data, environment, deadline, and a defect route.

Regression covers journeys that may be affected indirectly by shared objects or automation. Automated Apex and Flow tests help, but user acceptance validates workflow meaning and usability. Volume tests should approximate skew and batch sizes where risk warrants.

Acceptance evidence includes build/version, tester, scenario, result, screenshots/logs where useful, defects, retest, and approver. A sign-off is meaningful only when entry/exit criteria and unresolved risks are visible.

## Field practice

Write an acceptance scenario with explicit persona, starting data, action, expected record changes, expected denial, integration message, and report result. Include a second user who must not see the changed record and a bulk variant with mixed valid/invalid inputs. Store build identifier and evidence with the result. When a defect is fixed, rerun the failed scenario plus neighboring regression cases; a screenshot of the happy path alone does not demonstrate security, transaction behavior, or downstream integrity.

## Summary

Effective testing is risk-based and persona-aware. It combines automation with business acceptance and preserves evidence tied to a specific release.

## References

- https://help.salesforce.com/s/articleView?id=sf.deploy_test_deployments.htm&type=5
- https://architect.salesforce.com/well-architected/resilient
