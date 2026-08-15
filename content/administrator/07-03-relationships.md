---
id: admin-07-03
slug: relationship-design
title: Relationship Design
summary: Model ownership, optionality, rollups, and many-to-many relationships with the right relationship type.
module: object-manager-data-model
moduleTitle: Object Manager, Fields, Relationships, Record Types, and Business Processes
track: administrator
level: intermediate
order: 3
objectives: [Compare lookup and master-detail, Design junction objects, Anticipate deletion and sharing effects]
prerequisites: [admin-07-02]
tags: [relationships, lookup, master-detail, junction-object]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Object Relationships
    url: https://trailhead.salesforce.com/content/learn/modules/data_modeling/object_relationships
  - title: Custom Relationship Fields
    url: https://help.salesforce.com/s/articleView?id=sf.relationships_considerations.htm&type=5
---

# Relationship Design

Relationships express dependency and cardinality. A lookup is generally looser: the child can have independent ownership and sharing, and the relationship may be optional. Master-detail makes the detail dependent on the master, inherits ownership and sharing, supports native roll-up summaries, and introduces cascade behavior.

## Ask lifecycle questions

Do not choose master-detail merely to obtain a rollup. Ask whether a child has meaning without its parent, whether it should be independently owned, what happens when the parent is deleted, whether reparenting is allowed, and how users need to report and secure it. Those answers determine the relationship; aggregation is secondary.

A many-to-many relationship uses a junction object with relationships to both sides. The junction can carry attributes of the association: enrollment date, allocation percentage, role, or status. This is more expressive than a multi-select picklist and supports reliable reporting.

> **Common mistake:** Modeling a many-to-many fact as a comma-separated field. It cannot enforce referential integrity or report cleanly.

## Operational effects

Relationships influence record access, sharing recalculation, deletion, imports, duplicate management, and query selectivity. Large parent-child populations require volume testing. External IDs and unique fields can support idempotent relationship loading during integrations.

Document cardinality and deletion expectations on the ERD. Test orphan handling, parent merge, ownership transfer, undelete, and data import order. A schema change that converts or removes a relationship needs a data migration and dependency inventory covering reports, Flow, formulas, code, and integrations.

## Summary

Choose relationships from lifecycle, ownership, security, and cardinality. Junction objects model associations; dependency should be intentional, not an accidental side effect of rollup requirements.

## References

- https://trailhead.salesforce.com/content/learn/modules/data_modeling/object_relationships
- https://help.salesforce.com/s/articleView?id=sf.relationships_considerations.htm&type=5
