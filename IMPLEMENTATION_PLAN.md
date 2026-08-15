# Salesforce Studybook — Implementation Plan

This file is the execution contract for the local Salesforce Studybook. The product is an English-language, offline-first reading application for Salesforce administrators and developers.

## Delivery checklist

- [x] Phase 0 — Project foundation and documentation
- [x] Phase 1 — Markdown contracts, SQLite and content indexing
- [x] Phase 2 — Reader, table of contents and search
- [x] Phase 3 — Reading state, bookmarks, settings and backup
- [x] Phase 4 — Page and module PDF export
- [x] Phase 5 — Five Common Foundation modules
- [x] Phase 6 — Eleven Administrator modules
- [x] Phase 7 — Seven Developer modules
- [x] Phase 8 — Editorial, visual and accessibility QA
- [x] Phase 9 — Cross-platform build and release hardening

## Product contract

- TypeScript, React and Vite client with a Node/Express API bound to `127.0.0.1`.
- Markdown is the editorial source of truth; SQLite stores the search index and personal state.
- No authentication, cloud database, CDN, quiz engine, CMS, or executable code playground.
- The reader provides hierarchical contents, previous/next navigation, global search, bookmarks, reading position, completion, recent pages, responsive layout, and light/dark/system themes.
- Direct A4 PDF export is available for both an individual page and a complete module.
- The finished edition contains 23 modules and 150–180 substantive pages with official sources, snippets, diagrams or annotated screenshots where useful.

## Content contract

Required frontmatter: `id`, `slug`, `title`, `summary`, `module`, `track`, `level`, `order`, `objectives`, `prerequisites`, `tags`, `certifications`, `contentType`, `reviewedAgainst`, `lastReviewed`, and `sources`.

Supported tracks are `common`, `administrator`, and `developer`. Supported levels are `beginner`, `intermediate`, and `advanced`. IDs are immutable. Slugs are unique. Every image requires alt text and a caption or documented decorative role. Release-sensitive claims require an official Salesforce source.

## Curriculum

### Common Foundation

1. Platform ecosystem, multitenancy, metadata, org types, and seasonal releases.
2. CRM concepts, standard objects, and business processes.
3. Data modeling, relationships, schema design, and data integrity.
4. Lightning Experience, navigation, productivity, and mobile fundamentals.
5. Security layers, automation choices, and shared platform limits.

### Administrator

6. Company settings, licenses, users, authentication, and identity.
7. Object Manager, fields, relationships, record types, and business processes.
8. Page layouts, Lightning App Builder, apps, actions, and UI customization.
9. Profiles, permission sets, restriction rules, sharing, and auditing.
10. Sales Cloud: leads, accounts, contacts, opportunities, campaigns, and forecasting.
11. Service Cloud: cases, queues, assignment, escalation, knowledge, and entitlements.
12. Data import/export, quality, deduplication, backup, and governance.
13. Flow, approvals, and declarative automation: patterns, errors, limits, and testing.
14. Reports, report types, dashboards, folders, and analytics security.
15. Sandboxes, deployment, release management, monitoring, and governance.
16. Agentforce administration: trust, grounding, access, actions, and governance.

### Developer

17. Developer environments, metadata, Salesforce CLI, Git, and project structure.
18. Apex language, object-oriented design, services, triggers, and transactions.
19. SOQL, SOSL, DML, data access security, and dynamic queries.
20. Governor limits, bulkification, asynchronous Apex, and large-data patterns.
21. Testing, test data, mocking, debugging, logs, and code quality.
22. Lightning Web Components: lifecycle, composition, data access, events, and security.
23. Integrations, APIs, callouts, OAuth, events, packaging, CI/CD, and Agentforce extensions.

## API contract

- `GET /api/v1/book`
- `GET /api/v1/pages/:slug`
- `GET /api/v1/search`
- `GET /api/v1/state`
- `PUT /api/v1/state/pages/:id`
- `PUT|DELETE /api/v1/bookmarks/:id`
- `PUT /api/v1/settings`
- `GET /api/v1/backup`
- `POST /api/v1/backup/import`
- `GET /api/v1/pdf/pages/:slug`
- `GET /api/v1/pdf/modules/:moduleId`
- `GET /api/v1/health`

## Release gates

Every phase must pass type checking, tests, content validation, and production build before its checklist item is closed. PDF fixtures must be rendered to PNG and inspected for clipping, overlap, broken tables, missing images, illegible code, headers, footers, and page numbering. The application targets keyboard operation and WCAG 2.2 AA for essential flows.

## Decisions log

- 2026-08-15: Content and interface language set to English.
- 2026-08-15: Local, single-user operation with SQLite and JSON backup selected.
- 2026-08-15: Common foundation plus Administrator and Developer tracks selected.
- 2026-08-15: Practical curriculum with certification mapping selected.
- 2026-08-15: Direct PDF export for page and module selected.
- 2026-08-15: The final 161-page allocation is Common 35, Administrator 77, and Developer 49; this preserves exactly seven chapters per module.
- 2026-08-15: Markdown renderer versioning is included in content hashes so renderer or sanitization changes force a safe SQLite reindex.
- 2026-08-15: Cross-platform verification is encoded in `.github/workflows/ci.yml` for Windows, macOS, and Linux.

## Final verification record

- `npm run content:validate`: 161 chapters, 23 modules; Common 35, Administrator 77, Developer 49.
- `npm run typecheck` and `npm run lint`: passed.
- `npm test`: backend 4/4 and client 4/4 passed.
- `npm run test:e2e`: navigation/search, persisted state, PDF download, and Axe WCAG A/AA checks passed 4/4.
- `npm run test:pdf`: real page and module Chromium rendering, PDF signature, cache, and missing-content cases passed.
- `npm run build`: production server and Vite client built successfully; production deep-link and health smoke tests returned HTTP 200 with 161 indexed pages.
- Visual PDF QA: all three pages of the representative page PDF plus the module cover, contents, first chapter, and a code-heavy Apex export were rendered through Poppler and inspected without clipping, overlap, broken code, or missing images.

## Cloudflare static branch

The `cloudflare-static` branch is a deployment-oriented variant of this plan. It generates `public/studybook-content.json` from Markdown at build time and ships only Vite static assets in `dist-client/`. Browser-side search replaces SQLite FTS5; bookmarks, preferences, reading progress, and JSON backup are stored in browser `localStorage`; and the browser print dialog provides **Save as PDF** for individual pages and complete modules. This variant intentionally has no Express runtime, SQLite runtime, Playwright runtime, Cloudflare Worker, D1 database, secret, or service binding.
