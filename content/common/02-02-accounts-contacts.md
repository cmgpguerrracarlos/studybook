---
id: common02-02
slug: accounts-and-contacts
title: Accounts, Contacts, and Relationships
summary: Model organizations, people, ownership, and relationship context with standard CRM objects.
module: crm-and-business-processes
moduleTitle: CRM Concepts, Standard Objects, and Business Processes
track: common
level: beginner
order: 2
objectives: [Differentiate Account and Contact, Model B2B and person-centric scenarios, Prevent duplicate customer identity]
prerequisites: [common02-01]
tags: [accounts, contacts, relationships, identity]
certifications: [Platform Administrator, Platform App Builder]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Accounts and Contacts
    url: https://trailhead.salesforce.com/content/learn/modules/accounts_contacts_lightning_experience
---

# Accounts, Contacts, and Relationships

In a business-to-business model, Account represents an organization and Contact represents a person associated with it. Ownership, activities, Opportunities, and Cases form a shared customer view around those records.

## Identity and context

Choose stable external keys for integrations and matching rules for human entry. Organization name alone is not unique; email may be shared or change. Combine reliable identifiers and provide a stewardship process for ambiguous duplicates.

Account hierarchies can represent corporate structures, but ownership, billing, service entitlements, and reporting may follow different hierarchies. Do not force every relationship into Parent Account. Contacts to Multiple Accounts supports additional business relationships while preserving a primary account in supported models.

Person Accounts combine selected Account and Contact behavior for individual consumers when enabled. Enabling them is an architectural decision with data, automation, integration, and reporting consequences.

> **Common mistake:** Creating a custom “Customer” object before testing whether Account, Contact, Person Accounts, and standard relationships satisfy the lifecycle.

## Access and stewardship

Account ownership often influences record sharing. Contacts, Opportunities, Cases, and activities may inherit or derive access differently. Test real personas rather than assuming one owner model covers the customer graph.

Use duplicate and matching rules to detect possible duplicates, then define merge authority and preservation rules. A merge can affect related records and integrations; external systems need the surviving identity.

> **Field note:** Model legal entity, selling relationship, service relationship, and reporting rollup separately before deciding they are the same Account hierarchy.

## Summary

Accounts and Contacts establish shared customer identity and context. Use standard relationships first, durable matching, explicit hierarchy purposes, and governed duplicate resolution.

## References

- [Accounts and Contacts in Lightning Experience](https://trailhead.salesforce.com/content/learn/modules/accounts_contacts_lightning_experience)
