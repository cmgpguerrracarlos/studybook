import fs from "node:fs";
import path from "node:path";
import { loadContent } from "../src/server/content.js";

type PageSummary = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  level: "beginner" | "intermediate" | "advanced";
  order: number;
};

type Module = {
  id: string;
  title: string;
  summary: string;
  track: "common" | "administrator" | "developer";
  level: "beginner" | "intermediate" | "advanced";
  order: number;
  pages: PageSummary[];
};

const contentDir = path.resolve(process.argv[2] || "content");
const outputPath = path.resolve(process.argv[3] || "public/studybook-content.json");
const release = process.env.STUDYBOOK_RELEASE || "Winter '26";
const parsed = loadContent(contentDir).sort((left, right) =>
  left.moduleOrder - right.moduleOrder || left.meta.order - right.meta.order || left.meta.title.localeCompare(right.meta.title),
);

const modules = new Map<string, Module>();
for (const item of parsed) {
  let module = modules.get(item.meta.module);
  if (!module) {
    module = {
      id: item.meta.module,
      title: item.moduleTitle,
      summary: item.moduleSummary,
      track: item.meta.track,
      level: item.meta.level,
      order: item.moduleOrder,
      pages: [],
    };
    modules.set(module.id, module);
  }
  module.pages.push({
    id: item.meta.id,
    slug: item.meta.slug,
    title: item.meta.title,
    summary: item.meta.summary,
    level: item.meta.level,
    order: item.meta.order,
  });
}

const orderedModules = [...modules.values()].sort((left, right) => left.order - right.order);
const summaryBySlug = new Map<string, PageSummary>();
for (const module of orderedModules) for (const page of module.pages) summaryBySlug.set(page.slug, page);

const pages = Object.fromEntries(parsed.map((item, index) => {
  const module = modules.get(item.meta.module)!;
  const sources = item.meta.sources.map((source) => typeof source === "string" ? { title: source, url: source } : source);
  const previous = parsed[index - 1] ? summaryBySlug.get(parsed[index - 1].meta.slug) ?? null : null;
  const next = parsed[index + 1] ? summaryBySlug.get(parsed[index + 1].meta.slug) ?? null : null;
  return [item.meta.slug, {
    page: {
      id: item.meta.id,
      slug: item.meta.slug,
      title: item.meta.title,
      summary: item.meta.summary,
      module: item.meta.module,
      moduleTitle: item.moduleTitle,
      track: item.meta.track,
      level: item.meta.level,
      order: item.meta.order,
      html: item.html,
      objectives: item.meta.objectives,
      tags: item.meta.tags,
      certifications: item.meta.certifications,
      reviewedAgainst: item.meta.reviewedAgainst,
      lastReviewed: item.meta.lastReviewed,
      sources,
    },
    module,
    previous,
    next,
  }];
}));

const searchIndex = parsed.map((item) => ({
  id: item.meta.id,
  slug: item.meta.slug,
  title: item.meta.title,
  summary: item.meta.summary,
  moduleTitle: item.moduleTitle,
  track: item.meta.track,
  level: item.meta.level,
  order: item.meta.order,
  tags: item.meta.tags,
  text: `${item.meta.title} ${item.meta.summary} ${item.meta.tags.join(" ")} ${item.plainText}`.toLowerCase(),
}));

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify({ release, book: { release, modules: orderedModules }, pages, searchIndex })}\n`);
console.log(`Static studybook written: ${parsed.length} chapters to ${path.relative(process.cwd(), outputPath)}`);
