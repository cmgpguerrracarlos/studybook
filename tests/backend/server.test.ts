import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import type { Server } from "node:http";
import { createApp } from "../../src/server/app.js";
import { ContentValidationError, loadContent } from "../../src/server/content.js";
import { openDatabase } from "../../src/server/database.js";

const FIRST_PAGE = `---
id: platform-basics
slug: platform-basics
title: Platform Basics
summary: Understand the core platform architecture.
module: 01-platform
moduleTitle: Platform Ecosystem
moduleSummary: Learn how the Salesforce platform is organized.
moduleOrder: 1
track: common
level: beginner
order: 1
objectives:
  - Explain multitenancy
prerequisites: []
tags: [platform, architecture]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Summer '26
lastReviewed: '2026-08-15'
sources:
  - title: Salesforce Architecture
    url: https://architect.salesforce.com/fundamentals/platform-multitenant-architecture
---

# Shared platform

Salesforce uses a **multitenant** architecture.

:::note
Metadata describes the configuration of an org.
:::

\`\`\`apex
List<Account> accounts = [SELECT Id, Name FROM Account LIMIT 10];
\`\`\`
`;

const SECOND_PAGE = `---
id: org-types
slug: org-types
title: Org Types
summary: Compare production and sandbox organizations.
module: 01-platform
moduleTitle: Platform Ecosystem
moduleSummary: Learn how the Salesforce platform is organized.
moduleOrder: 1
track: common
level: beginner
order: 2
objectives: [Compare common org types]
prerequisites: [platform-basics]
tags: [orgs, sandbox]
certifications: [Platform Administrator]
contentType: evergreen
reviewedAgainst: Summer '26
lastReviewed: '2026-08-15'
sources: [https://help.salesforce.com/s/articleView?id=sf.data_sandbox_environments.htm&type=5]
---

# Organization types

Read [Platform Basics](studybook:platform-basics) before this page.
`;

function fixture(): string {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "studybook-backend-"));
  fs.writeFileSync(path.join(directory, "01-platform-basics.md"), FIRST_PAGE);
  fs.writeFileSync(path.join(directory, "02-org-types.md"), SECOND_PAGE);
  return directory;
}

async function withServer(run: (baseUrl: string) => Promise<void>): Promise<void> {
  const contentDir = fixture();
  const db = openDatabase(":memory:");
  const app = createApp({ db, contentDir, release: "Summer '26", pdf: false });
  let server: Server | undefined;
  try {
    server = await new Promise<Server>((resolve) => {
      const value = app.listen(0, "127.0.0.1", () => resolve(value));
    });
    const address = server.address();
    assert(address && typeof address === "object");
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise<void>((resolve) => server ? server.close(() => resolve()) : resolve());
    db.close();
    fs.rmSync(contentDir, { recursive: true, force: true });
  }
}

test("syncs Markdown and exposes book, page and FTS search contracts", async () => {
  await withServer(async (baseUrl) => {
    const health = await fetch(`${baseUrl}/api/v1/health`).then((response) => response.json());
    assert.deepEqual(health, { status: "ok", schemaVersion: 1, release: "Summer '26", pages: 2 });

    const book = await fetch(`${baseUrl}/api/v1/book`).then((response) => response.json());
    assert.equal(book.modules.length, 1);
    assert.deepEqual(book.modules[0].pages.map((page: { slug: string }) => page.slug), ["platform-basics", "org-types"]);

    const page = await fetch(`${baseUrl}/api/v1/pages/platform-basics`).then((response) => response.json());
    assert.match(page.page.html, /<strong>multitenant<\/strong>/);
    assert.equal(page.next.slug, "org-types");

    const search = await fetch(`${baseUrl}/api/v1/search?q=multitenant`).then((response) => response.json());
    assert.equal(search.results[0].slug, "platform-basics");
    assert.match(search.results[0].excerpt, /<mark>multitenant<\/mark>/i);
  });
});

test("persists reading state and merges a validated backup", async () => {
  await withServer(async (baseUrl) => {
    let response = await fetch(`${baseUrl}/api/v1/state/pages/platform-basics`, {
      method: "PUT", headers: { "content-type": "application/json" },
      body: JSON.stringify({ completed: true, scrollRatio: 0.75, lastHeading: "Shared platform" }),
    });
    assert.equal(response.status, 200);
    response = await fetch(`${baseUrl}/api/v1/bookmarks/platform-basics`, { method: "PUT" });
    assert.equal(response.status, 200);
    response = await fetch(`${baseUrl}/api/v1/settings`, {
      method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ theme: "dark" }),
    });
    assert.equal(response.status, 200);

    const state = await fetch(`${baseUrl}/api/v1/state`).then((result) => result.json());
    assert.deepEqual(state.bookmarks, ["platform-basics"]);
    assert.equal(state.reading[0].completed, true);
    assert.equal(state.settings.theme, "dark");

    const backupResponse = await fetch(`${baseUrl}/api/v1/backup`);
    assert.match(backupResponse.headers.get("content-disposition") ?? "", /attachment/);
    const backup = await backupResponse.json();
    backup.bookmarks.push({ pageId: "retired-page", createdAt: new Date().toISOString() });
    const imported = await fetch(`${baseUrl}/api/v1/backup/import`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(backup),
    }).then((result) => result.json());
    assert.deepEqual(imported.unknownPageIds, ["retired-page"]);
  });
});

test("rejects invalid content before changing the database", () => {
  const contentDir = fixture();
  fs.writeFileSync(path.join(contentDir, "broken.md"), FIRST_PAGE.replace("id: platform-basics", "id: duplicate").replace("slug: platform-basics", "slug: org-types"));
  try {
    assert.throws(() => loadContent(contentDir), (error: unknown) => {
      assert(error instanceof ContentValidationError);
      assert(error.issues.some((issue) => issue.message.includes("Duplicate slug")));
      return true;
    });
  } finally {
    fs.rmSync(contentDir, { recursive: true, force: true });
  }
});

test("validates request bodies and reports an unavailable PDF engine", async () => {
  await withServer(async (baseUrl) => {
    const invalid = await fetch(`${baseUrl}/api/v1/state/pages/platform-basics`, {
      method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ scrollRatio: 4 }),
    });
    assert.equal(invalid.status, 400);
    assert.equal((await invalid.json()).error.code, "INVALID_REQUEST");

    const pdf = await fetch(`${baseUrl}/api/v1/pdf/pages/platform-basics`);
    assert.equal(pdf.status, 503);
    assert.equal((await pdf.json()).error.code, "PDF_ENGINE_UNAVAILABLE");
  });
});
