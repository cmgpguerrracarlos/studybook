---
id: admin-15-02
slug: metadata-deployment-paths
title: Metadata Deployment Paths
summary: Promote metadata through reviewed, dependency-aware, repeatable deployment mechanisms.
module: deployment-governance
moduleTitle: Sandboxes, Deployment, Release Management, Monitoring, and Governance
track: administrator
level: intermediate
order: 2
objectives: [Compare deployment mechanisms, Inventory dependencies, Separate metadata and data migration]
prerequisites: [admin-15-01]
tags: [metadata, deployment, change-sets]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Deploy Changes
    url: https://help.salesforce.com/s/articleView?id=sf.deploy.htm&type=5
  - title: Change Sets
    url: https://help.salesforce.com/s/articleView?id=sf.changesets.htm&type=5
---

# Metadata Deployment Paths

Change sets provide an org-to-org UI deployment path. Salesforce CLI and Metadata API support source-driven automation. Unlocked packages can provide modular lifecycle management. Select an approach that produces repeatability, review evidence, and rollback—not merely the quickest upload.

Metadata dependencies include fields, record types, permission sets, flows, Apex, layouts, pages, apps, custom labels, and report assets. Use validation deployment where available and capture test results. Some changes require ordered activation or manual post-deploy steps.

> **Field note:** Metadata deployment does not migrate business data. Picklist values, configuration records, queues, users, and reference data may need a separate governed plan.

Maintain a manifest and release notes. Compare source and target settings, licenses, features, and API versions. Avoid editing production after deployment; reconcile any emergency change back into the source of truth.

Rollback can mean deploying a previous version, deactivating a flow, restoring data, or executing a forward fix. Define it per change and verify that the prior metadata remains compatible with transformed data.

## Field practice

Deploy a new required business field through an expand-migrate-contract sequence. First add it optional with permission sets, layout, automation, and report updates; deploy and backfill data with reconciliation. Next enforce the business rule only after all creation channels supply a value. Finally remove the deprecated field after consumers migrate. List metadata dependencies and data steps separately, validate the deployment in the target, and prove the rollback version remains compatible with already transformed records.

## Summary

Deployment is a dependency-aware promotion of metadata plus explicit data and activation steps. Repeatability and reconciliation matter more than the chosen transport.

## References

- https://help.salesforce.com/s/articleView?id=sf.deploy.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.changesets.htm&type=5
