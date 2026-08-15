import {
  BackupSchema,
  DEFAULT_SETTINGS,
  SettingsPatchSchema,
  type StudybookBackup,
} from "../shared/contracts.js";
import type { StudybookDatabase } from "./database.js";

type PageRow = Record<string, unknown> & {
  id: string; slug: string; title: string; summary: string; module_id: string; module_title: string;
  module_summary: string; module_order: number; track: "common" | "administrator" | "developer";
  level: "beginner" | "intermediate" | "advanced"; page_order: number; objectives_json: string;
  prerequisites_json: string; tags_json: string; certifications_json: string; content_type: string;
  reviewed_against: string; last_reviewed: string; sources_json: string; markdown: string; html: string;
};

const PAGE_COLUMNS = `id, slug, title, summary, module_id, module_title, module_summary, module_order,
  track, level, page_order, objectives_json, prerequisites_json, tags_json, certifications_json,
  content_type, reviewed_against, last_reviewed, sources_json, markdown, html`;

function json<T>(value: string): T { return JSON.parse(value) as T; }

function pageDetails(row: PageRow) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    moduleId: row.module_id,
    moduleTitle: row.module_title,
    track: row.track,
    level: row.level,
    order: row.page_order,
    objectives: json<string[]>(row.objectives_json),
    prerequisites: json<string[]>(row.prerequisites_json),
    tags: json<string[]>(row.tags_json),
    certifications: json<string[]>(row.certifications_json),
    contentType: row.content_type,
    reviewedAgainst: row.reviewed_against,
    lastReviewed: row.last_reviewed,
    sources: json<Array<string | { title: string; url: string }>>(row.sources_json),
    markdown: row.markdown,
    html: row.html,
  };
}

export class StudybookRepository {
  constructor(private readonly db: StudybookDatabase, private readonly release: string) {}

  book() {
    const rows = this.db.prepare(`SELECT ${PAGE_COLUMNS} FROM pages ORDER BY module_order, page_order, title`).all() as PageRow[];
    const modules = new Map<string, ReturnType<StudybookRepository["moduleFromRow"]>>();
    for (const row of rows) {
      let module = modules.get(row.module_id);
      if (!module) {
        module = this.moduleFromRow(row);
        modules.set(row.module_id, module);
      }
      module.pages.push({ id: row.id, slug: row.slug, title: row.title, summary: row.summary, level: row.level, order: row.page_order });
    }
    return { release: this.release, modules: [...modules.values()] };
  }

  private moduleFromRow(row: PageRow) {
    return {
      id: row.module_id,
      title: row.module_title,
      track: row.track,
      level: row.level,
      order: row.module_order,
      summary: row.module_summary,
      pages: [] as Array<{ id: string; slug: string; title: string; summary: string; level: typeof row.level; order: number }>,
    };
  }

  page(slug: string) {
    const row = this.db.prepare(`SELECT ${PAGE_COLUMNS} FROM pages WHERE slug = ?`).get(slug) as PageRow | undefined;
    if (!row) return undefined;
    const modulePages = this.db.prepare(`SELECT id, slug, title, summary, level, page_order AS pageOrder
      FROM pages WHERE module_id = ? ORDER BY page_order, title`).all(row.module_id) as Array<{
        id: string; slug: string; title: string; summary: string; level: PageRow["level"]; pageOrder: number;
      }>;
    const previous = this.db.prepare(`SELECT id, slug, title FROM pages
      WHERE (module_order < ? OR (module_order = ? AND page_order < ?))
      ORDER BY module_order DESC, page_order DESC LIMIT 1`).get(row.module_order, row.module_order, row.page_order);
    const next = this.db.prepare(`SELECT id, slug, title FROM pages
      WHERE (module_order > ? OR (module_order = ? AND page_order > ?))
      ORDER BY module_order, page_order LIMIT 1`).get(row.module_order, row.module_order, row.page_order);
    return {
      page: pageDetails(row),
      previous: previous ?? null,
      next: next ?? null,
      module: {
        id: row.module_id,
        title: row.module_title,
        summary: row.module_summary,
        order: row.module_order,
        track: row.track,
        level: row.level,
        pages: modulePages.map((page) => ({ ...page, order: page.pageOrder })),
      },
    };
  }

  search(query: string, filters: { track?: string; module?: string; level?: string }) {
    const trimmed = query.trim();
    if (!trimmed) return { query: trimmed, results: [] };
    const match = trimmed.split(/\s+/).filter(Boolean).slice(0, 12).map((part) => `"${part.replace(/"/g, '""')}"*`).join(" AND ");
    const clauses = ["pages_fts MATCH ?"];
    const params: unknown[] = [match];
    if (filters.track) { clauses.push("p.track = ?"); params.push(filters.track); }
    if (filters.module) { clauses.push("p.module_id = ?"); params.push(filters.module); }
    if (filters.level) { clauses.push("p.level = ?"); params.push(filters.level); }
    const rows = this.db.prepare(`
      SELECT p.id, p.slug, p.title, p.summary, p.module_title AS moduleTitle, p.track, p.level,
        snippet(pages_fts, 3, '<mark>', '</mark>', ' … ', 24) AS excerpt
      FROM pages_fts JOIN pages p ON p.id = pages_fts.page_id
      WHERE ${clauses.join(" AND ")}
      ORDER BY bm25(pages_fts, 5.0, 2.0, 1.0, 0.5), p.module_order, p.page_order LIMIT 50
    `).all(...params);
    return { query: trimmed, results: rows };
  }

  state() {
    const bookmarks = (this.db.prepare("SELECT page_id FROM bookmarks ORDER BY created_at DESC").all() as Array<{ page_id: string }>).map((row) => row.page_id);
    const reading = this.db.prepare(`SELECT r.page_id AS pageId, p.slug, r.completed AS completed,
      r.scroll_ratio AS scrollRatio, r.last_heading AS lastHeading, r.last_opened AS lastOpened
      FROM reading_state r LEFT JOIN pages p ON p.id = r.page_id ORDER BY r.last_opened DESC`).all()
      .map((row) => ({ ...(row as Record<string, unknown>), completed: Boolean((row as { completed: number }).completed) }));
    return { bookmarks, reading, settings: this.settings() };
  }

  updateReading(pageId: string, patch: { completed?: boolean; scrollRatio?: number; lastHeading?: string | null }) {
    this.requirePage(pageId);
    const existing = this.db.prepare("SELECT completed, scroll_ratio, last_heading FROM reading_state WHERE page_id = ?").get(pageId) as
      { completed: number; scroll_ratio: number; last_heading: string | null } | undefined;
    const now = new Date().toISOString();
    this.db.prepare(`INSERT INTO reading_state(page_id, completed, scroll_ratio, last_heading, last_opened)
      VALUES(?,?,?,?,?) ON CONFLICT(page_id) DO UPDATE SET completed=excluded.completed,
      scroll_ratio=excluded.scroll_ratio, last_heading=excluded.last_heading, last_opened=excluded.last_opened`)
      .run(pageId, Number(patch.completed ?? Boolean(existing?.completed)), patch.scrollRatio ?? existing?.scroll_ratio ?? 0,
        patch.lastHeading === undefined ? existing?.last_heading ?? null : patch.lastHeading, now);
    return this.state();
  }

  addBookmark(pageId: string) {
    this.requirePage(pageId);
    this.db.prepare("INSERT INTO bookmarks(page_id, created_at) VALUES(?,?) ON CONFLICT(page_id) DO NOTHING").run(pageId, new Date().toISOString());
    return this.state();
  }

  removeBookmark(pageId: string) {
    this.db.prepare("DELETE FROM bookmarks WHERE page_id = ?").run(pageId);
    return this.state();
  }

  settings() {
    const row = this.db.prepare("SELECT theme, font_scale, reading_width FROM settings WHERE id = 1").get() as
      { theme: "light" | "dark" | "system"; font_scale: number; reading_width: number } | undefined;
    return row ? { theme: row.theme, fontScale: row.font_scale, readingWidth: row.reading_width } : DEFAULT_SETTINGS;
  }

  updateSettings(input: unknown) {
    const patch = SettingsPatchSchema.parse(input);
    const value = { ...this.settings(), ...patch };
    this.db.prepare("UPDATE settings SET theme = ?, font_scale = ?, reading_width = ? WHERE id = 1")
      .run(value.theme, value.fontScale, value.readingWidth);
    return value;
  }

  backup(): StudybookBackup {
    const bookmarks = this.db.prepare("SELECT page_id AS pageId, created_at AS createdAt FROM bookmarks ORDER BY created_at").all() as StudybookBackup["bookmarks"];
    const reading = (this.db.prepare(`SELECT page_id AS pageId, completed, scroll_ratio AS scrollRatio,
      last_heading AS lastHeading, last_opened AS lastOpened FROM reading_state ORDER BY last_opened`).all() as Array<Record<string, unknown>>)
      .map((row) => ({ ...row, completed: Boolean(row.completed) })) as StudybookBackup["reading"];
    return { schemaVersion: 1, exportedAt: new Date().toISOString(), bookmarks, reading, settings: this.settings() };
  }

  importBackup(input: unknown) {
    const backup = BackupSchema.parse(input);
    const unknownPageIds = new Set<string>();
    const pageExists = this.db.prepare("SELECT 1 FROM pages WHERE id = ?");
    const transaction = this.db.transaction(() => {
      for (const bookmark of backup.bookmarks) {
        if (!pageExists.get(bookmark.pageId)) { unknownPageIds.add(bookmark.pageId); continue; }
        this.db.prepare("INSERT INTO bookmarks(page_id, created_at) VALUES(?,?) ON CONFLICT(page_id) DO UPDATE SET created_at=excluded.created_at")
          .run(bookmark.pageId, bookmark.createdAt);
      }
      for (const reading of backup.reading) {
        if (!pageExists.get(reading.pageId)) { unknownPageIds.add(reading.pageId); continue; }
        this.db.prepare(`INSERT INTO reading_state(page_id, completed, scroll_ratio, last_heading, last_opened)
          VALUES(?,?,?,?,?) ON CONFLICT(page_id) DO UPDATE SET completed=excluded.completed,
          scroll_ratio=excluded.scroll_ratio, last_heading=excluded.last_heading, last_opened=excluded.last_opened`)
          .run(reading.pageId, Number(reading.completed), reading.scrollRatio, reading.lastHeading, reading.lastOpened);
      }
      this.updateSettings(backup.settings);
    });
    transaction();
    return { imported: true, unknownPageIds: [...unknownPageIds], state: this.state() };
  }

  private requirePage(pageId: string): void {
    if (!this.db.prepare("SELECT 1 FROM pages WHERE id = ?").get(pageId)) {
      const error = new Error(`Page '${pageId}' was not found`);
      Object.assign(error, { status: 404 });
      throw error;
    }
  }
}
