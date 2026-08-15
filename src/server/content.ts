import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { PageFrontmatterSchema, type PageFrontmatter } from "../shared/contracts.js";
import type { StudybookDatabase } from "./database.js";
import { renderMarkdown } from "./markdown.js";

// Include the renderer contract in the persisted content hash so a Markdown or
// sanitization change rebuilds SQLite even when the source file is unchanged.
const RENDERER_VERSION = "2";

export interface ParsedPage {
  meta: PageFrontmatter;
  moduleTitle: string;
  moduleSummary: string;
  moduleOrder: number;
  markdown: string;
  html: string;
  plainText: string;
  hash: string;
  sourcePath: string;
}

export interface ContentValidationIssue {
  file: string;
  message: string;
}

export class ContentValidationError extends Error {
  constructor(public readonly issues: ContentValidationIssue[]) {
    super(`Content validation failed with ${issues.length} issue(s)`);
    this.name = "ContentValidationError";
  }
}

function listMarkdownFiles(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];
  const files: string[] = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...listMarkdownFiles(target));
    else if (entry.isFile() && /\.md$/i.test(entry.name)) files.push(target);
  }
  return files.sort();
}

function validateImages(markdown: string, sourcePath: string): ContentValidationIssue[] {
  const issues: ContentValidationIssue[] = [];
  for (const match of markdown.matchAll(/!\[([^\]]*)\]\(([^\s)]+)(?:\s+["'][^"']*["'])?\)/g)) {
    const [, alt, target] = match;
    if (!alt.trim()) issues.push({ file: sourcePath, message: `Image '${target}' is missing alt text` });
    if (target.startsWith("/")) {
      const resolved = path.resolve("public", decodeURIComponent(target.slice(1)));
      if (!fs.existsSync(resolved)) issues.push({ file: sourcePath, message: `Public image not found: ${target}` });
    } else if (!/^(https?:|data:)/i.test(target)) {
      const resolved = path.resolve(path.dirname(sourcePath), decodeURIComponent(target));
      if (!fs.existsSync(resolved)) issues.push({ file: sourcePath, message: `Image not found: ${target}` });
    }
  }
  return issues;
}

function internalLinkTargets(markdown: string): string[] {
  const targets: string[] = [];
  for (const match of markdown.matchAll(/\[[^\]]+\]\((?:studybook:|\/pages\/)([a-z0-9-]+)(?:#[^)]+)?\)/gi)) {
    targets.push(match[1]);
  }
  return targets;
}

function deriveModuleOrder(meta: PageFrontmatter): number {
  if (meta.moduleOrder) return meta.moduleOrder;
  const match = meta.id.match(/(\d{1,2})/);
  if (!match) throw new Error(`Cannot derive module order from page id '${meta.id}'`);
  return Number(match[1]);
}

export function loadContent(contentDir: string): ParsedPage[] {
  const issues: ContentValidationIssue[] = [];
  const pages: ParsedPage[] = [];

  for (const sourcePath of listMarkdownFiles(contentDir)) {
    try {
      const raw = fs.readFileSync(sourcePath, "utf8");
      const parsed = matter(raw);
      const result = PageFrontmatterSchema.safeParse(parsed.data);
      if (!result.success) {
        for (const issue of result.error.issues) {
          issues.push({ file: sourcePath, message: `${issue.path.join(".") || "frontmatter"}: ${issue.message}` });
        }
        continue;
      }
      issues.push(...validateImages(parsed.content, sourcePath));
      const bodyMarkdown = parsed.content
        .replace(/^\s*#\s+[^\r\n]+(?:\r?\n)+/, "")
        .replace(/\r?\n## References\s*\r?\n[\s\S]*$/i, "");
      const rendered = renderMarkdown(bodyMarkdown);
      pages.push({
        meta: result.data,
        moduleTitle: result.data.moduleTitle ?? result.data.module.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        moduleSummary: result.data.moduleSummary ?? result.data.summary,
        moduleOrder: deriveModuleOrder(result.data),
        markdown: bodyMarkdown,
        html: rendered.html,
        plainText: rendered.plainText,
        hash: crypto.createHash("sha256").update(RENDERER_VERSION).update("\0").update(raw).digest("hex"),
        sourcePath: path.resolve(sourcePath),
      });
    } catch (error) {
      issues.push({ file: sourcePath, message: error instanceof Error ? error.message : String(error) });
    }
  }

  const ids = new Map<string, string>();
  const slugs = new Map<string, string>();
  for (const page of pages) {
    for (const [value, map, label] of [[page.meta.id, ids, "id"], [page.meta.slug, slugs, "slug"]] as const) {
      const previous = map.get(value);
      if (previous) issues.push({ file: page.sourcePath, message: `Duplicate ${label} '${value}' (also in ${previous})` });
      else map.set(value, page.sourcePath);
    }
  }
  for (const page of pages) {
    for (const prerequisite of page.meta.prerequisites) {
      if (!ids.has(prerequisite) && !slugs.has(prerequisite)) {
        issues.push({ file: page.sourcePath, message: `Unknown prerequisite '${prerequisite}'` });
      }
    }
    for (const target of internalLinkTargets(page.markdown)) {
      if (!slugs.has(target)) issues.push({ file: page.sourcePath, message: `Broken internal page link '${target}'` });
    }
  }
  if (issues.length) throw new ContentValidationError(issues);
  return pages.sort((a, b) => a.moduleOrder - b.moduleOrder || a.meta.order - b.meta.order || a.meta.slug.localeCompare(b.meta.slug));
}

export function syncContent(db: StudybookDatabase, contentDir: string): { added: number; updated: number; removed: number; unchanged: number } {
  const pages = loadContent(contentDir);
  const current = new Map((db.prepare("SELECT id, content_hash FROM pages").all() as Array<{ id: string; content_hash: string }>).map((row) => [row.id, row.content_hash]));
  const incomingIds = new Set(pages.map((page) => page.meta.id));
  let added = 0;
  let updated = 0;
  let unchanged = 0;
  let removed = 0;

  const apply = db.transaction(() => {
    const upsert = db.prepare(`
      INSERT INTO pages (
        id, slug, title, summary, module_id, module_title, module_summary, module_order, track, level,
        page_order, objectives_json, prerequisites_json, tags_json, certifications_json, content_type,
        reviewed_against, last_reviewed, sources_json, markdown, html, plain_text, content_hash, source_path, synced_at
      ) VALUES (
        @id, @slug, @title, @summary, @moduleId, @moduleTitle, @moduleSummary, @moduleOrder, @track, @level,
        @pageOrder, @objectives, @prerequisites, @tags, @certifications, @contentType,
        @reviewedAgainst, @lastReviewed, @sources, @markdown, @html, @plainText, @hash, @sourcePath, @now
      ) ON CONFLICT(id) DO UPDATE SET
        slug=excluded.slug, title=excluded.title, summary=excluded.summary, module_id=excluded.module_id,
        module_title=excluded.module_title, module_summary=excluded.module_summary, module_order=excluded.module_order,
        track=excluded.track, level=excluded.level, page_order=excluded.page_order,
        objectives_json=excluded.objectives_json, prerequisites_json=excluded.prerequisites_json,
        tags_json=excluded.tags_json, certifications_json=excluded.certifications_json,
        content_type=excluded.content_type, reviewed_against=excluded.reviewed_against,
        last_reviewed=excluded.last_reviewed, sources_json=excluded.sources_json, markdown=excluded.markdown,
        html=excluded.html, plain_text=excluded.plain_text, content_hash=excluded.content_hash,
        source_path=excluded.source_path, synced_at=excluded.synced_at
    `);
    const deleteFts = db.prepare("DELETE FROM pages_fts WHERE page_id = ?");
    const insertFts = db.prepare("INSERT INTO pages_fts (page_id, title, summary, body, tags) VALUES (?, ?, ?, ?, ?)");
    const upsertSync = db.prepare("INSERT INTO content_sync(source_path, content_hash, synced_at) VALUES(?,?,?) ON CONFLICT(source_path) DO UPDATE SET content_hash=excluded.content_hash, synced_at=excluded.synced_at");

    for (const page of pages) {
      const previousHash = current.get(page.meta.id);
      if (previousHash === page.hash) {
        unchanged++;
        continue;
      }
      if (previousHash) updated++;
      else added++;
      const now = new Date().toISOString();
      upsert.run({
        id: page.meta.id, slug: page.meta.slug, title: page.meta.title, summary: page.meta.summary,
        moduleId: page.meta.module, moduleTitle: page.moduleTitle, moduleSummary: page.moduleSummary,
        moduleOrder: page.moduleOrder, track: page.meta.track, level: page.meta.level, pageOrder: page.meta.order,
        objectives: JSON.stringify(page.meta.objectives), prerequisites: JSON.stringify(page.meta.prerequisites),
        tags: JSON.stringify(page.meta.tags), certifications: JSON.stringify(page.meta.certifications),
        contentType: page.meta.contentType, reviewedAgainst: page.meta.reviewedAgainst,
        lastReviewed: page.meta.lastReviewed, sources: JSON.stringify(page.meta.sources), markdown: page.markdown,
        html: page.html, plainText: page.plainText, hash: page.hash, sourcePath: page.sourcePath, now,
      });
      deleteFts.run(page.meta.id);
      insertFts.run(page.meta.id, page.meta.title, page.meta.summary, page.plainText, page.meta.tags.join(" "));
      upsertSync.run(page.sourcePath, page.hash, now);
    }

    for (const id of current.keys()) {
      if (!incomingIds.has(id)) {
        deleteFts.run(id);
        db.prepare("DELETE FROM pages WHERE id = ?").run(id);
        removed++;
      }
    }
    db.prepare("DELETE FROM content_sync WHERE source_path NOT IN (SELECT source_path FROM pages)").run();
  });
  apply();
  return { added, updated, removed, unchanged };
}
