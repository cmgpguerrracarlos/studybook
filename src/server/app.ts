import path from "node:path";
import fs from "node:fs";
import express, { type ErrorRequestHandler, type Express } from "express";
import { ZodError } from "zod";
import { ReadingStateInputSchema } from "../shared/contracts.js";
import { openDatabase, type StudybookDatabase } from "./database.js";
import { syncContent } from "./content.js";
import { createPlaywrightPdfService, PdfServiceUnavailableError, type PdfService } from "./pdf.js";
import { StudybookRepository } from "./repository.js";

export interface CreateAppOptions {
  db?: StudybookDatabase;
  databasePath?: string;
  contentDir?: string;
  release?: string;
  syncOnStart?: boolean;
  pdf?: PdfService | false;
  clientDir?: string;
}

export interface StudybookApp extends Express {
  locals: Express["locals"] & { db: StudybookDatabase; repository: StudybookRepository; pdf?: PdfService };
}

function safeFilename(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
}

export function createApp(options: CreateAppOptions = {}): StudybookApp {
  const db = options.db ?? openDatabase(options.databasePath);
  const release = options.release ?? process.env.STUDYBOOK_RELEASE ?? "Winter '26";
  const contentDir = path.resolve(options.contentDir ?? process.env.STUDYBOOK_CONTENT_DIR ?? "content");
  if (options.syncOnStart !== false) syncContent(db, contentDir);
  const repository = new StudybookRepository(db, release);
  const pdf = options.pdf === false ? undefined : options.pdf ?? createPlaywrightPdfService(repository);
  const app = express() as StudybookApp;
  app.locals.db = db;
  app.locals.repository = repository;
  app.locals.pdf = pdf;
  app.disable("x-powered-by");
  app.use(express.json({ limit: "5mb", strict: true }));

  app.get("/api/v1/book", (_request, response) => response.json(repository.book()));

  app.get("/api/v1/pages/:slug", (request, response) => {
    const result = repository.page(request.params.slug);
    if (!result) return response.status(404).json({ error: { code: "PAGE_NOT_FOUND", message: "Page not found" } });
    return response.json(result);
  });

  app.get("/api/v1/search", (request, response) => {
    const query = typeof request.query.q === "string" ? request.query.q : "";
    const filter = (key: "track" | "module" | "level") => typeof request.query[key] === "string" ? request.query[key] : undefined;
    return response.json(repository.search(query, { track: filter("track"), module: filter("module"), level: filter("level") }));
  });

  app.get("/api/v1/state", (_request, response) => response.json(repository.state()));

  app.put("/api/v1/state/pages/:id", (request, response) => {
    const patch = ReadingStateInputSchema.parse(request.body);
    return response.json(repository.updateReading(request.params.id, patch));
  });

  app.put("/api/v1/bookmarks/:id", (request, response) => response.json(repository.addBookmark(request.params.id)));
  app.delete("/api/v1/bookmarks/:id", (request, response) => response.json(repository.removeBookmark(request.params.id)));

  app.put("/api/v1/settings", (request, response) => response.json({ settings: repository.updateSettings(request.body) }));

  app.get("/api/v1/backup", (_request, response) => {
    const date = new Date().toISOString().slice(0, 10);
    response.setHeader("Content-Disposition", `attachment; filename="salesforce-studybook-backup-${date}.json"`);
    return response.json(repository.backup());
  });

  app.post("/api/v1/backup/import", (request, response) => response.json(repository.importBackup(request.body)));

  async function sendPdf(kind: "page" | "module", id: string, response: express.Response) {
    if (!pdf) throw new PdfServiceUnavailableError();
    const document = await pdf[kind](id);
    if (!document) return response.status(404).json({ error: { code: "PDF_CONTENT_NOT_FOUND", message: "PDF source content not found" } });
    const fallback = `salesforce-studybook-${safeFilename(id)}.pdf`;
    response.type("application/pdf");
    response.setHeader("Content-Disposition", `attachment; filename="${safeFilename(document.filename) || fallback.replace(/\.pdf$/, "")}.pdf"`);
    return response.send(Buffer.from(document.bytes));
  }

  app.get("/api/v1/pdf/pages/:slug", async (request, response, next) => {
    try { await sendPdf("page", request.params.slug, response); } catch (error) { next(error); }
  });
  app.get("/api/v1/pdf/modules/:moduleId", async (request, response, next) => {
    try { await sendPdf("module", request.params.moduleId, response); } catch (error) { next(error); }
  });

  app.get("/api/v1/health", (_request, response) => {
    const schemaVersion = (db.prepare("SELECT MAX(version) AS version FROM schema_migrations").get() as { version: number }).version;
    const pages = (db.prepare("SELECT COUNT(*) AS count FROM pages").get() as { count: number }).count;
    return response.json({ status: "ok", schemaVersion, release, pages });
  });

  if (options.clientDir && fs.existsSync(path.join(options.clientDir, "index.html"))) {
    app.use(express.static(options.clientDir));
    app.use((request, response, next) => {
      if (request.method !== "GET" || request.path.startsWith("/api/")) return next();
      return response.sendFile(path.join(options.clientDir!, "index.html"));
    });
  }

  app.use((_request, response) => response.status(404).json({ error: { code: "NOT_FOUND", message: "Route not found" } }));

  const errors: ErrorRequestHandler = (error, _request, response, _next) => {
    if (error instanceof ZodError) {
      return response.status(400).json({ error: { code: "INVALID_REQUEST", message: "Request validation failed", details: error.issues } });
    }
    if (error instanceof SyntaxError && "body" in error) {
      return response.status(400).json({ error: { code: "INVALID_JSON", message: "Request body is not valid JSON" } });
    }
    const status = typeof error?.status === "number" ? error.status : 500;
    const code = typeof error?.code === "string" ? error.code : status === 404 ? "NOT_FOUND" : "INTERNAL_ERROR";
    return response.status(status).json({ error: { code, message: status >= 500 && code === "INTERNAL_ERROR" ? "Internal server error" : error?.message } });
  };
  app.use(errors);
  return app;
}
