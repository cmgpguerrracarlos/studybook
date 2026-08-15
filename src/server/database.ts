import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { getStudybookDataDir } from "./data-dir.js";

export type StudybookDatabase = Database.Database;

export function openDatabase(filename?: string): StudybookDatabase {
  const target = filename ?? path.join(getStudybookDataDir(), "studybook.sqlite");
  if (target !== ":memory:") fs.mkdirSync(path.dirname(target), { recursive: true });
  const db = new Database(target);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  migrate(db);
  return db;
}

function migrate(db: StudybookDatabase): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      applied_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pages (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      module_id TEXT NOT NULL,
      module_title TEXT NOT NULL,
      module_summary TEXT NOT NULL,
      module_order INTEGER NOT NULL,
      track TEXT NOT NULL CHECK(track IN ('common','administrator','developer')),
      level TEXT NOT NULL CHECK(level IN ('beginner','intermediate','advanced')),
      page_order INTEGER NOT NULL,
      objectives_json TEXT NOT NULL,
      prerequisites_json TEXT NOT NULL,
      tags_json TEXT NOT NULL,
      certifications_json TEXT NOT NULL,
      content_type TEXT NOT NULL,
      reviewed_against TEXT NOT NULL,
      last_reviewed TEXT NOT NULL,
      sources_json TEXT NOT NULL,
      markdown TEXT NOT NULL,
      html TEXT NOT NULL,
      plain_text TEXT NOT NULL,
      content_hash TEXT NOT NULL,
      source_path TEXT NOT NULL,
      synced_at TEXT NOT NULL
    );

    CREATE VIRTUAL TABLE IF NOT EXISTS pages_fts USING fts5(
      page_id UNINDEXED, title, summary, body, tags, tokenize='unicode61 remove_diacritics 2'
    );

    CREATE TABLE IF NOT EXISTS content_sync (
      source_path TEXT PRIMARY KEY,
      content_hash TEXT NOT NULL,
      synced_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      page_id TEXT PRIMARY KEY REFERENCES pages(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reading_state (
      page_id TEXT PRIMARY KEY REFERENCES pages(id) ON DELETE CASCADE,
      completed INTEGER NOT NULL DEFAULT 0,
      scroll_ratio REAL NOT NULL DEFAULT 0,
      last_heading TEXT,
      last_opened TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY CHECK(id = 1),
      theme TEXT NOT NULL,
      font_scale REAL NOT NULL,
      reading_width REAL NOT NULL
    );

    INSERT OR IGNORE INTO settings (id, theme, font_scale, reading_width)
      VALUES (1, 'system', 1, 760);
    INSERT OR IGNORE INTO schema_migrations (version, applied_at)
      VALUES (1, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));
  `);
}
