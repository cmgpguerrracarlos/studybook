---
id: admin-07-02
slug: fields-types-and-data-quality
title: Fields, Types, and Data Quality
summary: Select field types and constraints that preserve meaning while supporting automation and analytics.
module: object-manager-data-model
moduleTitle: Object Manager, Fields, Relationships, Record Types, and Business Processes
track: administrator
level: beginner
order: 2
objectives: [Choose appropriate field types, Separate validation from guidance, Plan safe field evolution]
prerequisites: [admin-07-01]
tags: [fields, validation, data-quality]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Custom Fields
    url: https://help.salesforce.com/s/articleView?id=sf.adding_fields.htm&type=5
  - title: Validation Rules
    url: https://help.salesforce.com/s/articleView?id=sf.fields_about_field_validation.htm&type=5
---

# Fields, Types, and Data Quality

Field type is a semantic choice. Dates should be Date fields, quantities should be Number, and controlled categories usually belong in picklists. Storing everything as Text sacrifices validation, sorting, formulas, reporting, and integration clarity.

## Design deliberately

For each field define purpose, owner, type, length or precision, requiredness, default, sensitivity, source of truth, allowed values, and retirement rule. Use help text to explain intent and examples. Description is administrator-facing documentation; help text is user-facing guidance.

Requiredness exists at different layers. A universally required field can be enforced at schema level. Page-layout requiredness affects only that UI, not API or automation. A validation rule can express conditional requirements across channels, but it must account for imports, integrations, and repair workflows.

```text
AND(
  ISPICKVAL(Stage__c, "Approved"),
  ISBLANK(Approval_Date__c)
)
```

> **Field note:** A validation rule should state a business invariant and give an actionable error. “Invalid value” is not actionable.

Changing types can truncate values, invalidate formulas, alter reports, or fail because of incompatible data. Profile current values, find references, create a migration plan, test automation, and preserve rollback data. Picklist value retirement is safer than deletion until historical records and integrations are understood.

Formula fields calculate at read time and do not store independent truth. Roll-up summaries require qualifying master-detail relationships. Treat cross-object formulas and deeply nested logic as dependencies to monitor.

## Summary

Fields encode business meaning. Strong types, documented ownership, layered validation, and governed change produce higher-quality data than UI guidance alone.

## References

- https://help.salesforce.com/s/articleView?id=sf.adding_fields.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.fields_about_field_validation.htm&type=5
