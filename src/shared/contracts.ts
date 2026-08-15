import { z } from "zod";

export const TrackSchema = z.enum(["common", "administrator", "developer"]);
export const LevelSchema = z.enum(["beginner", "intermediate", "advanced"]);

const SourceSchema = z.union([
  z.string().url(),
  z.object({
    title: z.string().min(1),
    url: z.string().url(),
  }),
]);

export const PageFrontmatterSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  module: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  moduleTitle: z.string().min(1).optional(),
  moduleSummary: z.string().min(1).optional(),
  moduleOrder: z.number().int().positive().optional(),
  track: TrackSchema,
  level: LevelSchema,
  order: z.number().int().positive(),
  objectives: z.array(z.string().min(1)).min(1),
  prerequisites: z.array(z.string().min(1)).default([]),
  tags: z.array(z.string().min(1)).default([]),
  certifications: z.array(z.string().min(1)).default([]),
  contentType: z.enum(["evergreen", "release-specific"]),
  reviewedAgainst: z.string().min(1),
  lastReviewed: z.union([
    z.string().date(),
    z.date().transform((value) => value.toISOString().slice(0, 10)),
  ]),
  sources: z.array(SourceSchema).min(1),
});

export type PageFrontmatter = z.infer<typeof PageFrontmatterSchema>;

export const ReadingStateInputSchema = z.object({
  completed: z.boolean().optional(),
  scrollRatio: z.number().min(0).max(1).optional(),
  lastHeading: z.string().max(240).nullable().optional(),
});

export const SettingsSchema = z.object({
  theme: z.enum(["light", "dark", "system"]),
  fontScale: z.number().min(0.8).max(1.5),
  readingWidth: z.number().min(640).max(900),
});

export const SettingsPatchSchema = SettingsSchema.partial();
export type StudybookSettings = z.infer<typeof SettingsSchema>;

export const DEFAULT_SETTINGS: StudybookSettings = {
  theme: "system",
  fontScale: 1,
  readingWidth: 760,
};

export const BackupSchema = z.object({
  schemaVersion: z.literal(1),
  exportedAt: z.string().datetime(),
  bookmarks: z.array(z.object({ pageId: z.string(), createdAt: z.string().datetime() })),
  reading: z.array(z.object({
    pageId: z.string(),
    completed: z.boolean(),
    scrollRatio: z.number().min(0).max(1),
    lastHeading: z.string().nullable(),
    lastOpened: z.string().datetime(),
  })),
  settings: SettingsSchema,
});

export type StudybookBackup = z.infer<typeof BackupSchema>;

export interface PageListItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  level: z.infer<typeof LevelSchema>;
  order: number;
}

export interface BookModule {
  id: string;
  title: string;
  track: z.infer<typeof TrackSchema>;
  level: z.infer<typeof LevelSchema>;
  order: number;
  summary: string;
  pages: PageListItem[];
}
