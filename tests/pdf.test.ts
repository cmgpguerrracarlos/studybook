import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { openDatabase } from "../src/server/database.js";
import { syncContent } from "../src/server/content.js";
import { PlaywrightPdfService } from "../src/server/pdf.js";
import { StudybookRepository } from "../src/server/repository.js";

test("renders and caches valid page and module PDF documents", { timeout: 60_000 }, async () => {
  const db = openDatabase(":memory:");
  syncContent(db, path.resolve("content"));
  const service = new PlaywrightPdfService(new StudybookRepository(db, "Winter '26"), path.resolve("public"));

  try {
    const page = await service.page("salesforce-platform-overview");
    assert.ok(page);
    assert.equal(page.filename, "salesforce-studybook-salesforce-platform-overview");
    assert.equal(Buffer.from(page.bytes.subarray(0, 4)).toString("ascii"), "%PDF");
    assert.ok(page.bytes.byteLength > 100_000);

    const cached = await service.page("salesforce-platform-overview");
    assert.ok(cached);
    assert.deepEqual(cached.bytes, page.bytes);

    const module = await service.module("platform-ecosystem");
    assert.ok(module);
    assert.equal(module.filename, "salesforce-studybook-platform-ecosystem");
    assert.equal(Buffer.from(module.bytes.subarray(0, 4)).toString("ascii"), "%PDF");
    assert.ok(module.bytes.byteLength > page.bytes.byteLength);

    assert.equal(await service.page("missing-page"), undefined);
    assert.equal(await service.module("missing-module"), undefined);
  } finally {
    await service.close();
    db.close();
  }
});
