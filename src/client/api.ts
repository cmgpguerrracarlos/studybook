export type Track = "common" | "administrator" | "developer";
export type Level = "beginner" | "intermediate" | "advanced";

export interface PageSummary { id: string; slug: string; title: string; summary: string; level: Level; order: number }
export interface ModuleSummary { id: string; title: string; summary: string; track: Track; level: Level; order: number; pages: PageSummary[] }
export interface BookPayload { release: string; modules: ModuleSummary[] }
export interface SourceLink { title: string; url: string }
export interface PageDetail extends PageSummary {
  module: string; moduleTitle: string; track: Track; html: string; objectives: string[]; tags: string[];
  certifications: string[]; reviewedAgainst: string; lastReviewed: string; sources: SourceLink[];
}
export interface PagePayload { page: PageDetail; module: ModuleSummary; previous: PageSummary | null; next: PageSummary | null }
export interface ReadingEntry { pageId: string; slug?: string; completed: boolean; scrollRatio: number; lastHeading?: string; lastOpened: string }
export interface StudyState { bookmarks: string[]; reading: ReadingEntry[]; settings: { theme: "light" | "dark" | "system"; fontScale: number; readingWidth: number } }
export interface SearchResult extends PageSummary { moduleTitle: string; track: Track; excerpt: string }

interface StaticSearchEntry extends Omit<SearchResult, "excerpt"> { tags: string[]; text: string }
interface StaticStudybook { release: string; book: BookPayload; pages: Record<string, PagePayload>; searchIndex: StaticSearchEntry[] }

const STORAGE_KEY = "salesforce-studybook-static-state-v1";
const defaultState: StudyState = { bookmarks: [], reading: [], settings: { theme: "system", fontScale: 1, readingWidth: 760 } };
let staticBook: Promise<StaticStudybook> | undefined;

function loadBook(): Promise<StaticStudybook> {
  staticBook ??= fetch("/studybook-content.json", { cache: "force-cache" }).then(async (response) => {
    if (!response.ok) throw new Error("The static studybook content could not be loaded.");
    return response.json() as Promise<StaticStudybook>;
  });
  return staticBook;
}

function readState(): StudyState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return structuredClone(defaultState);
    const value = JSON.parse(stored) as Partial<StudyState>;
    return {
      bookmarks: Array.isArray(value.bookmarks) ? value.bookmarks.filter((id): id is string => typeof id === "string") : [],
      reading: Array.isArray(value.reading) ? value.reading.filter((entry): entry is ReadingEntry => Boolean(entry && typeof entry.pageId === "string")) : [],
      settings: { ...defaultState.settings, ...(value.settings || {}) },
    };
  } catch { return structuredClone(defaultState); }
}

function writeState(state: StudyState): StudyState {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  return state;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]!);
}

function escapeRegex(value: string): string { return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

function searchExcerpt(entry: StaticSearchEntry, terms: string[]): string {
  const source = `${entry.summary} ${entry.text}`;
  const lowered = source.toLowerCase();
  const index = terms.map((term) => lowered.indexOf(term)).find((position) => position >= 0) ?? 0;
  const start = Math.max(0, index - 70);
  const snippet = source.slice(start, start + 230);
  const escaped = escapeHtml(snippet);
  return escaped.replace(new RegExp(`(${terms.map(escapeRegex).join("|")})`, "gi"), "<mark>$1</mark>") + (start + snippet.length < source.length ? "…" : "");
}

export const api = {
  book: async () => (await loadBook()).book,
  page: async (slug: string) => {
    const page = (await loadBook()).pages[slug];
    if (!page) throw new Error("Page not found");
    return page;
  },
  state: async () => readState(),
  search: async (query: string, track = "", level = "") => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return { query: "", results: [] as SearchResult[] };
    const results = (await loadBook()).searchIndex
      .filter((entry) => (!track || entry.track === track) && (!level || entry.level === level))
      .filter((entry) => terms.every((term) => entry.text.includes(term)))
      .slice(0, 50)
      .map(({ text, tags, ...entry }) => ({ ...entry, excerpt: searchExcerpt({ ...entry, text, tags }, terms) }));
    return { query: query.trim(), results };
  },
  updateReading: async (pageId: string, update: Partial<ReadingEntry>) => {
    const state = readState();
    const current = state.reading.find((entry) => entry.pageId === pageId);
    const next: ReadingEntry = { pageId, completed: update.completed ?? current?.completed ?? false, scrollRatio: update.scrollRatio ?? current?.scrollRatio ?? 0, lastHeading: update.lastHeading ?? current?.lastHeading, lastOpened: new Date().toISOString() };
    return writeState({ ...state, reading: [next, ...state.reading.filter((entry) => entry.pageId !== pageId)] });
  },
  bookmark: async (pageId: string, enabled: boolean) => {
    const state = readState();
    return writeState({ ...state, bookmarks: enabled ? [...new Set([...state.bookmarks, pageId])] : state.bookmarks.filter((id) => id !== pageId) });
  },
  settings: async (patch: Partial<StudyState["settings"]>) => {
    const state = readState();
    const settings = { ...state.settings, ...patch };
    writeState({ ...state, settings });
    return { settings };
  },
  exportBackup: () => JSON.stringify({ schemaVersion: 1, exportedAt: new Date().toISOString(), ...readState() }, null, 2),
  importBackup: async (payload: unknown) => {
    if (!payload || typeof payload !== "object") throw new Error("The backup is not valid JSON.");
    const value = payload as Partial<StudyState>;
    const state = writeState({
      bookmarks: Array.isArray(value.bookmarks) ? value.bookmarks.filter((id): id is string => typeof id === "string") : [],
      reading: Array.isArray(value.reading) ? value.reading.filter((entry): entry is ReadingEntry => Boolean(entry && typeof entry.pageId === "string")) : [],
      settings: { ...defaultState.settings, ...(value.settings || {}) },
    });
    return { imported: true as const, unknownPageIds: [], state };
  },
};
