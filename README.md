# Salesforce Studybook

Salesforce Studybook is a static, English-language field guide for administrators and developers. It combines a structured curriculum with browser-side search, bookmarks, reading progress, local JSON backups, and printable page/module views.

## Requirements

- Node.js 20.15 or newer
- npm 10 or newer
- A modern browser; the reader has no server or database runtime dependency

No Salesforce org, account, cloud database, API, or external service is required to read the book. The content index is generated at build time and personal state stays in the browser's `localStorage`.

## Start locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173`.

For a production-style local build:

```bash
npm run build
```

The build produces a self-contained static site in `dist-client/`.

## Deploy to Cloudflare Pages

This branch is ready for Cloudflare Pages. Import the repository in the Cloudflare dashboard and use:

- Build command: `npm run build`
- Build output directory: `dist-client`
- Node.js: 20+

The included `wrangler.jsonc` exposes the same output directory for direct Wrangler deployment. No bindings, secrets, databases, Workers API, or Browser Rendering entitlement are required.

For a direct CLI deployment, run:

```bash
npm run deploy:cloudflare
```

This command deploys `dist-client` to **Cloudflare Pages**. Do not use `wrangler deploy`, which is the separate command for deploying a Worker script.

## Useful commands

- `npm run content:validate` — validate frontmatter, links, sources, ordering, and assets.
- `npm run content:static` — build the static JSON index consumed by the reader.
- `npm run typecheck` — check client and server types.
- `npm test` — run unit and API integration tests.
- `npm run test:e2e` — run browser-level reader tests.
- `npm run test:e2e` — verify navigation, browser-side state, printing, and accessibility.
- `npm run build` — generate content and compile the deployable static site.

## Content authoring

Chapters live under `content/<track>/` and use their numeric module prefix in the filename. Markdown is the source of truth. Every chapter requires stable `id` and `slug` values, module and track metadata, learning objectives, prerequisites, tags, certification mapping, release review metadata, and official sources.

Run `npm run content:validate` before committing editorial changes. Do not copy certification questions, Trailhead prose, or protected documentation. Explain concepts in original language and link to official references.

The current release label is configured in the server content settings. Review release-sensitive chapters for each Spring, Summer, and Winter release.

## Local data and backup

Reading progress, bookmarks, and preferences are stored only in the current browser's `localStorage`. The static content file is rebuilt from Markdown during every application build.

Use **Reading settings → Export JSON** to back up personal state. Import restores that state in the current browser; it does not send data anywhere.

## PDF export

Every reader page offers **Print page**, while **Print module** opens a print-ready document containing the module's ordered chapters and official references. Select **Save as PDF** in the browser print dialog for a PDF without a server-side renderer.

## Project map

- `src/client` — React reader, navigation, search, state, and settings.
- `scripts/build-static-content.ts` — build-time Markdown-to-JSON index generator.
- `src/shared` — shared contracts and validators.
- `content` — the complete source edition.
- `scripts` — content validation and synchronization.
- `tests` — client, browser, content, printing, and accessibility checks.
- `IMPLEMENTATION_PLAN.md` — phased delivery contract and decision log.
