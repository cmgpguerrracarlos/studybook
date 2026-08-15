import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { chromium, type Browser } from "playwright";
import type { StudybookRepository } from "./repository.js";

export interface PdfDocument {
  bytes: Uint8Array;
  filename: string;
}

export interface PdfService {
  page(slug: string): Promise<PdfDocument | undefined>;
  module(moduleId: string): Promise<PdfDocument | undefined>;
  close?(): Promise<void>;
}

export class PdfServiceUnavailableError extends Error {
  readonly status = 503;
  readonly code = "PDF_ENGINE_UNAVAILABLE";

  constructor(message = "The local PDF engine is unavailable. Install Chromium with 'npx playwright install chromium'.") {
    super(message);
  }
}

function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  })[character]!);
}

function safeSlug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "export";
}

function inlineLocalImages(html: string, publicDir: string): string {
  return html.replace(/src=["']\/(assets\/[^"']+)["']/gi, (full, relative: string) => {
    const target = path.resolve(publicDir, decodeURIComponent(relative));
    if (!target.startsWith(path.resolve(publicDir)) || !fs.existsSync(target)) return full;
    const extension = path.extname(target).toLowerCase();
    const mime = extension === ".png" ? "image/png" : extension === ".webp" ? "image/webp" : extension === ".jpg" || extension === ".jpeg" ? "image/jpeg" : undefined;
    if (!mime) return full;
    return `src="data:${mime};base64,${fs.readFileSync(target).toString("base64")}"`;
  });
}

function sourceList(sources: Array<string | { title: string; url: string }>): string {
  return `<section class="references"><h2>Official sources</h2><ol>${sources.map((source) => {
    const url = typeof source === "string" ? source : source.url;
    const title = typeof source === "string" ? source : source.title;
    return `<li><a href="${escapeHtml(url)}">${escapeHtml(title)}</a><small>${escapeHtml(url)}</small></li>`;
  }).join("")}</ol></section>`;
}

const PRINT_CSS = `
  @page { size: A4; margin: 18mm 17mm 20mm; }
  * { box-sizing: border-box; }
  html { color: #202932; background: #fff; font-family: Arial, Helvetica, sans-serif; font-size: 10.5pt; }
  body { margin: 0; }
  a { color: #155da8; text-decoration: underline; text-underline-offset: 2px; }
  .cover { min-height: 225mm; display: flex; flex-direction: column; justify-content: center; border-top: 5px solid #155da8; page-break-after: always; }
  .cover .label, .chapter-label { color: #155da8; font-size: 8pt; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
  .cover h1 { max-width: 150mm; margin: 7mm 0 5mm; font-family: Georgia, 'Times New Roman', serif; font-size: 34pt; line-height: 1.05; font-weight: 500; letter-spacing: -.025em; }
  .cover p { max-width: 145mm; color: #59636b; font-family: Georgia, 'Times New Roman', serif; font-size: 14pt; line-height: 1.55; }
  .cover dl { margin-top: 18mm; display: grid; grid-template-columns: 35mm 1fr; gap: 3mm; font-size: 9pt; }
  .cover dt { color: #7b838a; text-transform: uppercase; letter-spacing: .08em; }.cover dd { margin: 0; font-weight: 600; }
  .contents-page { page-break-after: always; }.contents-page h1 { margin: 0 0 10mm; font-family: Georgia, serif; font-size: 26pt; font-weight: 500; }.contents-page ol { margin: 0; padding: 0; list-style: none; border-top: 1px solid #d9d8d3; }.contents-page li { display: grid; grid-template-columns: 10mm 1fr; gap: 4mm; padding: 4mm 0; border-bottom: 1px solid #d9d8d3; }.contents-page li span { color: #155da8; font-family: Consolas, monospace; font-size: 8pt; }.contents-page li b { font-family: Georgia, serif; font-size: 12pt; font-weight: 500; }
  article { break-before: page; }
  article.first { break-before: auto; }
  .chapter-header { margin-bottom: 9mm; padding-bottom: 6mm; border-bottom: 1px solid #d9d8d3; }
  .chapter-header h1 { margin: 4mm 0 3mm; font-family: Georgia, 'Times New Roman', serif; font-size: 28pt; line-height: 1.08; font-weight: 500; letter-spacing: -.02em; }
  .chapter-header .summary { color: #59636b; font-family: Georgia, 'Times New Roman', serif; font-size: 12.5pt; line-height: 1.5; }
  .metadata { display: flex; gap: 9mm; margin-top: 5mm; color: #707981; font-size: 7.5pt; text-transform: uppercase; letter-spacing: .05em; }
  .objectives { margin: 0 0 9mm; padding: 5mm 6mm; border-left: 2px solid #155da8; background: #edf4fa; break-inside: avoid; }.objectives b { font-size: 8.5pt; }.objectives ul { margin: 2mm 0 0; padding-left: 5mm; }.objectives li { margin: 1mm 0; }
  .content { color: #313a42; font-family: Georgia, 'Times New Roman', serif; line-height: 1.62; }
  .content h2 { margin: 9mm 0 3mm; color: #202932; font-size: 18pt; line-height: 1.2; font-weight: 500; break-after: avoid; }.content h3 { margin: 7mm 0 2mm; color: #202932; font-size: 13.5pt; font-weight: 600; break-after: avoid; }.content p { margin: 0 0 4mm; orphans: 3; widows: 3; }.content ul, .content ol { margin: 0 0 4mm; padding-left: 6mm; }.content li { margin: 1.4mm 0; }
  blockquote { margin: 6mm 0; padding: 4mm 5mm; border: 1px solid #e4d8bd; border-left: 2px solid #b96a20; background: #fbf7ea; break-inside: avoid; }
  blockquote p:last-child { margin-bottom: 0; }
  pre { position: relative; margin: 6mm 0; padding: 8mm 4mm 4mm; border-radius: 2mm; background: #17222b; color: #eef2f5; font-family: Consolas, 'Courier New', monospace; font-size: 7.5pt; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; break-inside: avoid-page; }
  pre::before { content: attr(data-language); position: absolute; top: 3mm; left: 4mm; color: #91a0ac; font-family: Arial, sans-serif; font-size: 6.5pt; text-transform: uppercase; letter-spacing: .1em; }.copy-code { display: none; }
  code:not(pre code) { padding: .2mm 1mm; border-radius: 1mm; background: #f0eee8; color: #a34d1d; font-family: Consolas, monospace; font-size: 8.5pt; }
  table { width: 100%; margin: 6mm 0; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 8pt; break-inside: avoid-page; } thead { display: table-header-group; } th { background: #f0eee8; color: #202932; text-align: left; } th, td { padding: 2.5mm 3mm; border: 1px solid #d9d8d3; vertical-align: top; }
  img { display: block; max-width: 100%; max-height: 190mm; object-fit: contain; margin: 6mm auto; break-inside: avoid; }
  .references { margin-top: 10mm; padding-top: 5mm; border-top: 1px solid #d9d8d3; break-before: auto; }.references h2 { margin: 0 0 3mm; font-family: Georgia, serif; font-size: 14pt; }.references ol { margin: 0; padding-left: 5mm; }.references li { margin: 2mm 0; font-size: 7.5pt; overflow-wrap: anywhere; }.references small { display: block; margin-top: .5mm; color: #737b82; }
`;

type PagePayload = NonNullable<ReturnType<StudybookRepository["page"]>>;

function chapterHtml(payload: PagePayload, publicDir: string, first = false): string {
  const page = payload.page;
  const objectives = page.objectives.length
    ? `<section class="objectives"><b>Learning objectives</b><ul>${page.objectives.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>`
    : "";
  return `<article class="${first ? "first" : ""}">
    <header class="chapter-header">
      <div class="chapter-label">${escapeHtml(page.track)} · ${escapeHtml(page.moduleTitle)}</div>
      <h1>${escapeHtml(page.title)}</h1>
      <div class="summary">${escapeHtml(page.summary)}</div>
      <div class="metadata"><span>Level: ${escapeHtml(page.level)}</span><span>Reviewed: ${escapeHtml(page.reviewedAgainst)}</span><span>Updated: ${escapeHtml(page.lastReviewed)}</span></div>
    </header>
    ${objectives}
    <div class="content">${inlineLocalImages(page.html, publicDir)}</div>
    ${sourceList(page.sources)}
  </article>`;
}

function documentHtml(title: string, body: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>${PRINT_CSS}</style></head><body>${body}</body></html>`;
}

export class PlaywrightPdfService implements PdfService {
  private browser?: Browser;
  private queue: Promise<unknown> = Promise.resolve();
  private readonly cache = new Map<string, Uint8Array>();

  constructor(private readonly repository: StudybookRepository, private readonly publicDir = path.resolve("public")) {}

  async page(slug: string): Promise<PdfDocument | undefined> {
    const payload = this.repository.page(slug);
    if (!payload) return undefined;
    const hash = crypto.createHash("sha256").update(JSON.stringify(payload.page)).digest("hex");
    const key = `page:${slug}:${hash}`;
    const bytes = await this.cached(key, () => this.render(documentHtml(payload.page.title, chapterHtml(payload, this.publicDir, true)), payload.page.title, payload.page.reviewedAgainst));
    return { bytes, filename: `salesforce-studybook-${safeSlug(slug)}` };
  }

  async module(moduleId: string): Promise<PdfDocument | undefined> {
    const module = this.repository.book().modules.find((item) => item.id === moduleId);
    if (!module) return undefined;
    const chapters = module.pages.map((page) => this.repository.page(page.slug)).filter((page): page is PagePayload => Boolean(page));
    const hash = crypto.createHash("sha256").update(JSON.stringify(chapters.map((item) => item.page))).digest("hex");
    const key = `module:${moduleId}:${hash}`;
    const cover = `<section class="cover"><div class="label">Salesforce Studybook · ${escapeHtml(module.track)} track</div><h1>${escapeHtml(module.title)}</h1><p>${escapeHtml(module.summary)}</p><dl><dt>Edition</dt><dd>${escapeHtml(chapters[0]?.page.reviewedAgainst ?? "Current")}</dd><dt>Level</dt><dd>${escapeHtml(module.level)}</dd><dt>Chapters</dt><dd>${chapters.length}</dd></dl></section>`;
    const contents = `<section class="contents-page"><h1>Contents</h1><ol>${chapters.map((item, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span><b>${escapeHtml(item.page.title)}</b></li>`).join("")}</ol></section>`;
    const body = cover + contents + chapters.map((page, index) => chapterHtml(page, this.publicDir, index === 0)).join("");
    const bytes = await this.cached(key, () => this.render(documentHtml(module.title, body), module.title, chapters[0]?.page.reviewedAgainst ?? "Current"));
    return { bytes, filename: `salesforce-studybook-${safeSlug(moduleId)}` };
  }

  private async cached(key: string, create: () => Promise<Uint8Array>): Promise<Uint8Array> {
    const existing = this.cache.get(key);
    if (existing) return existing;
    const bytes = await this.enqueue(create);
    this.cache.clear();
    this.cache.set(key, bytes);
    return bytes;
  }

  private enqueue<T>(job: () => Promise<T>): Promise<T> {
    const next = this.queue.then(job, job);
    this.queue = next.then(() => undefined, () => undefined);
    return next;
  }

  private async render(html: string, title: string, release: string): Promise<Uint8Array> {
    try {
      this.browser ??= await chromium.launch({ headless: true });
      const page = await this.browser.newPage();
      try {
        page.setDefaultTimeout(30_000);
        await page.setContent(html, { waitUntil: "load", timeout: 30_000 });
        await page.emulateMedia({ media: "print" });
        const pdf = await page.pdf({
          format: "A4",
          printBackground: true,
          displayHeaderFooter: true,
          margin: { top: "18mm", right: "17mm", bottom: "20mm", left: "17mm" },
          headerTemplate: `<div style="width:100%;padding:0 17mm;font:7px Arial;color:#7a8288;display:flex;justify-content:space-between"><span>Salesforce Studybook</span><span>${escapeHtml(title)}</span></div>`,
          footerTemplate: `<div style="width:100%;padding:0 17mm;font:7px Arial;color:#7a8288;display:flex;justify-content:space-between"><span>${escapeHtml(release)}</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`,
        });
        return new Uint8Array(pdf);
      } finally {
        await page.close();
      }
    } catch (error) {
      if (error instanceof PdfServiceUnavailableError) throw error;
      throw new PdfServiceUnavailableError(error instanceof Error ? error.message : String(error));
    }
  }

  async close(): Promise<void> {
    await this.browser?.close();
    this.browser = undefined;
  }
}

export function createPlaywrightPdfService(repository: StudybookRepository, publicDir?: string): PdfService {
  return new PlaywrightPdfService(repository, publicDir);
}
