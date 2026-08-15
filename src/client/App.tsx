import { createContext, FormEvent, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { api, BookPayload, ModuleSummary, PagePayload, SearchResult, StudyState, Track } from "./api";

const emptyState: StudyState = { bookmarks: [], reading: [], settings: { theme: "system", fontScale: 1, readingWidth: 760 } };

function escapeForPrint(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character]!);
}

function printStudybook(title: string, chapters: PagePayload[]): void {
  const popup = window.open("", "_blank", "popup=yes");
  if (!popup) { window.print(); return; }
  const body = chapters.map((payload) => {
    const content = payload.page.html.replace(/src="\/assets\//g, `src="${location.origin}/assets/`);
    const sources = payload.page.sources.map((source) => `<li><a href="${escapeForPrint(source.url)}">${escapeForPrint(source.title)}</a><small>${escapeForPrint(source.url)}</small></li>`).join("");
    return `<article><header><p>${escapeForPrint(payload.page.track)} · ${escapeForPrint(payload.module.title)}</p><h1>${escapeForPrint(payload.page.title)}</h1><div>${escapeForPrint(payload.page.summary)}</div><small>Level: ${escapeForPrint(payload.page.level)} · Reviewed: ${escapeForPrint(payload.page.reviewedAgainst)} · Updated: ${escapeForPrint(payload.page.lastReviewed)}</small></header><section class="objectives"><b>Learning objectives</b><ul>${payload.page.objectives.map((objective) => `<li>${escapeForPrint(objective)}</li>`).join("")}</ul></section><main>${content}</main><footer><h2>Official sources</h2><ol>${sources}</ol></footer></article>`;
  }).join("");
  popup.document.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeForPrint(title)}</title><style>@page{size:A4;margin:18mm}body{color:#202932;font:11pt Georgia,serif}article{break-before:page}article:first-child{break-before:auto}header{border-bottom:1px solid #d9d8d3;margin-bottom:7mm;padding-bottom:5mm}header p{color:#155da8;font:700 8pt Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase}h1{font-size:29pt;font-weight:500;line-height:1.1;margin:3mm 0}h2{font-size:15pt}.objectives,blockquote{break-inside:avoid;padding:4mm 5mm;border-left:2px solid #155da8;background:#edf4fa}.objectives ul{margin-bottom:0}main{line-height:1.6}main h2{break-after:avoid;margin-top:8mm}main img{display:block;max-width:100%;max-height:190mm;margin:6mm auto;break-inside:avoid}pre{white-space:pre-wrap;overflow-wrap:anywhere;break-inside:avoid;background:#17222b;color:#eef2f5;padding:7mm 4mm 4mm;font:7.5pt Consolas,monospace}.copy-code{display:none}table{width:100%;border-collapse:collapse;break-inside:avoid;font:8pt Arial,sans-serif}th,td{border:1px solid #d9d8d3;padding:2.5mm;text-align:left;vertical-align:top}thead{display:table-header-group}footer{margin-top:9mm;padding-top:4mm;border-top:1px solid #d9d8d3;font-family:Arial,sans-serif}footer small{display:block;color:#59636b;font-size:7pt}a{color:#155da8}</style></head><body>${body}</body></html>`);
  popup.document.close();
  window.setTimeout(() => { popup.focus(); popup.print(); }, 250);
}

function useLibrary() {
  const [book, setBook] = useState<BookPayload | null>(null);
  const [state, setState] = useState<StudyState>(emptyState);
  const [error, setError] = useState("");
  const refreshState = useCallback(() => api.state().then(setState).catch(() => undefined), []);
  useEffect(() => {
    Promise.all([api.book(), api.state()]).then(([nextBook, nextState]) => { setBook(nextBook); setState(nextState); }).catch((reason) => setError(reason instanceof Error ? reason.message : "The local library could not be loaded."));
  }, []);
  return { book, state, setState, refreshState, error };
}

export function App() {
  const library = useLibrary();
  useEffect(() => {
    const setting = library.state.settings.theme;
    const resolved = setting === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : setting;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.setProperty("--reader-scale", String(library.state.settings.fontScale));
    document.documentElement.style.setProperty("--reader-width", `${library.state.settings.readingWidth}px`);
  }, [library.state.settings]);
  return (
    <Routes>
      <Route path="*" element={<Shell {...library} />} />
    </Routes>
  );
}

type Library = ReturnType<typeof useLibrary>;
const LibraryContext = ({ value, children }: { value: Library; children: ReactNode }) => <libraryContext.Provider value={value}>{children}</libraryContext.Provider>;
const libraryContext = createContext<Library | null>(null);
const useStudybook = () => { const value = useContext(libraryContext); if (!value) throw new Error("Missing Studybook context"); return value; };

function Shell(library: Library) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => setMobileOpen(false), [location.pathname, location.search]);
  const submitSearch = (event: FormEvent) => { event.preventDefault(); if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`); };
  const completed = library.state.reading.filter((entry) => entry.completed).length;
  const total = library.book?.modules.reduce((sum, module) => sum + module.pages.length, 0) || 0;
  return (
    <LibraryContext value={library}>
      <div className="app-shell">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open table of contents">☰</button>
        <aside className={`sidebar ${mobileOpen ? "open" : ""}`} aria-label="Studybook navigation">
          <div className="brand"><Link to="/"><span className="brand-mark">S</span><span><b>Studybook</b><small>Salesforce field guide</small></span></Link><button className="close-menu" onClick={() => setMobileOpen(false)} aria-label="Close menu">×</button></div>
          <form className="search-control" onSubmit={submitSearch}><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search the studybook" placeholder="Search concepts, code…" /><button type="submit" aria-label="Run search">Enter</button></form>
          <nav className="contents" aria-label="Table of contents">
            {(["common", "administrator", "developer"] as Track[]).map((track) => (
              <div key={track} className="track-section"><p>{track === "common" ? "COMMON FOUNDATION" : `${track.toUpperCase()} TRACK`}</p>{library.book?.modules.filter((module) => module.track === track).map((module) => <ModuleNav key={module.id} module={module} />)}</div>
            ))}
          </nav>
          <div className="sidebar-links"><NavLink to="/bookmarks">☆ Bookmarks</NavLink><NavLink to="/settings">Aa Reading settings</NavLink></div>
          <div className="sidebar-progress"><div><span>{library.book?.release || "Current edition"}</span><b>{total ? Math.round(completed / total * 100) : 0}% read</b></div><div className="progress-track"><i style={{ width: `${total ? completed / total * 100 : 0}%` }} /></div></div>
        </aside>
        <main id="main-content" className="main-content"><PageStatus error={library.error} loading={!library.book && !library.error} /><RoutesOutlet /></main>
      </div>
    </LibraryContext>
  );
}

function RoutesOutlet() { const location = useLocation(); return <div key={`${location.pathname}${location.search}`} className="route-enter"><Routes><Route index element={<Home />} /><Route path="read/:slug" element={<Reader />} /><Route path="search" element={<Search />} /><Route path="bookmarks" element={<Bookmarks />} /><Route path="settings" element={<Settings />} /><Route path="*" element={<NotFound />} /></Routes></div>; }

function ModuleNav({ module }: { module: ModuleSummary }) {
  return <details className="module-nav"><summary><span>{String(module.order).padStart(2, "0")}</span><b>{module.title}</b><small>{module.pages.length}</small></summary><div>{module.pages.map((page) => <NavLink key={page.id} to={`/read/${page.slug}`}>{page.title}</NavLink>)}</div></details>;
}

function PageStatus({ error, loading }: { error: string; loading: boolean }) {
  if (loading) return <div className="status-banner">Opening the local library…</div>;
  if (error) return <div className="status-banner error"><b>Library unavailable.</b> {error}</div>;
  return null;
}

function Home() {
  const { book, state } = useStudybook();
  const latest = [...state.reading].sort((a, b) => b.lastOpened.localeCompare(a.lastOpened))[0];
  const latestPage = book?.modules.flatMap((module) => module.pages).find((page) => page.id === latest?.pageId);
  return <div className="home-page">
    <header className="home-hero"><div><p className="eyebrow">THE PRACTICAL SALESFORCE FIELD GUIDE</p><h1>Learn the platform.<br /><em>Understand the system.</em></h1><p>Follow a structured path from CRM foundations to secure automation, Apex, Lightning Web Components, and integrations.</p></div><div className="edition-stamp"><span>EDITION</span><b>{book?.release || "Winter ’26"}</b><small>23 modules · {book?.modules.reduce((sum, module) => sum + module.pages.length, 0) || 161} chapters</small></div></header>
    <figure className="platform-figure"><img src="/assets/platform-layers.png" alt="An abstract four-layer platform architecture connecting experiences, logic, data, and trust" /><figcaption><b>A platform mental model</b><span>Experience, logic, data, and trust form one connected system.</span></figcaption></figure>
    {latestPage && <section className="continue-card"><span>CONTINUE READING</span><div><h2>{latestPage.title}</h2><p>{latestPage.summary}</p></div><Link to={`/read/${latestPage.slug}`}>Resume <b>→</b></Link></section>}
    <section><div className="section-heading"><div><span>CHOOSE A PATH</span><h2>Build knowledge in layers</h2></div><p>Start with the shared platform model, then follow the route that matches your work.</p></div><div className="track-grid">{(["common", "administrator", "developer"] as Track[]).map((track) => <TrackCard key={track} track={track} modules={book?.modules.filter((item) => item.track === track) || []} />)}</div></section>
  </div>;
}

function TrackCard({ track, modules }: { track: Track; modules: ModuleSummary[] }) {
  const labels = { common: ["Foundation", "The shared mental model"], administrator: ["Administrator", "Configure with confidence"], developer: ["Developer", "Build within the platform"] } as const;
  const first = modules[0]?.pages[0];
  return <article className={`track-card ${track}`}><span className="track-number">{track === "common" ? "01" : track === "administrator" ? "02" : "03"}</span><div><small>{labels[track][0]}</small><h3>{labels[track][1]}</h3><p>{modules.length} modules · {modules.reduce((sum, module) => sum + module.pages.length, 0)} chapters</p></div>{first ? <Link to={`/read/${first.slug}`} aria-label={`Start ${labels[track][0]} track`}>→</Link> : <span className="pending">Preparing</span>}</article>;
}

function Reader() {
  const { slug = "" } = useParams();
  const { state, setState, refreshState } = useStudybook();
  const [payload, setPayload] = useState<PagePayload | null>(null);
  const [error, setError] = useState("");
  const [exporting, setExporting] = useState<"page" | "module" | "">("");
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const saveTimer = useRef<number | null>(null);
  const restoredPage = useRef("");
  useEffect(() => { setPayload(null); setError(""); api.page(slug).then((next) => { setPayload(next); document.title = `${next.page.title} · Salesforce Studybook`; api.updateReading(next.page.id, { lastOpened: new Date().toISOString() }).then(refreshState).catch(() => undefined); }).catch((reason) => setError(reason instanceof Error ? reason.message : "Page not found")); window.scrollTo(0, 0); }, [slug, refreshState]);
  useEffect(() => {
    if (!payload) return;
    const save = () => { const height = document.documentElement.scrollHeight - innerHeight; const ratio = height > 0 ? Math.min(1, scrollY / height) : 1; if (saveTimer.current) clearTimeout(saveTimer.current); saveTimer.current = window.setTimeout(() => api.updateReading(payload.page.id, { scrollRatio: ratio, lastOpened: new Date().toISOString() }).catch(() => undefined), 500); };
    addEventListener("scroll", save, { passive: true }); return () => { removeEventListener("scroll", save); if (saveTimer.current) clearTimeout(saveTimer.current); };
  }, [payload]);
  useEffect(() => {
    if (!payload || restoredPage.current === payload.page.id) return;
    const saved = state.reading.find((entry) => entry.pageId === payload.page.id);
    restoredPage.current = payload.page.id;
    if (!saved || saved.scrollRatio < 0.02) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const height = document.documentElement.scrollHeight - innerHeight;
      if (height > 0) scrollTo(0, height * saved.scrollRatio);
    }));
  }, [payload, state.reading]);
  if (error) return <ErrorPage title="This chapter could not be opened" detail={error} />;
  if (!payload) return <div className="reader-loading">Preparing chapter…</div>;
  const bookmarked = state.bookmarks.includes(payload.page.id);
  const completed = state.reading.find((item) => item.pageId === payload.page.id)?.completed || false;
  const toggleBookmark = async () => { const enabled = !bookmarked; await api.bookmark(payload.page.id, enabled); setState((current) => ({ ...current, bookmarks: enabled ? [...current.bookmarks, payload.page.id] : current.bookmarks.filter((id) => id !== payload.page.id) })); };
  const toggleComplete = async () => { const next = !completed; await api.updateReading(payload.page.id, { completed: next, lastOpened: new Date().toISOString() }); await refreshState(); };
  const downloadPdf = async (kind: "page" | "module") => {
    setExporting(kind);
    try {
      const chapters = kind === "page" ? [payload] : await Promise.all(payload.module.pages.map((page) => api.page(page.slug)));
      printStudybook(kind === "page" ? payload.page.title : payload.module.title, chapters);
    } finally { window.setTimeout(() => setExporting(""), 400); }
  };
  const handleMarkdownClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.matches("button.copy-code")) {
      const code = target.parentElement?.querySelector("code")?.textContent || "";
      navigator.clipboard.writeText(code).then(() => { target.textContent = "Copied"; setTimeout(() => target.textContent = "Copy", 1200); });
    } else if (target instanceof HTMLImageElement) {
      setLightbox({ src: target.src, alt: target.alt });
    }
  };
  return <div className="reader-route"><header className="reader-toolbar"><div className="breadcrumbs"><Link to="/">Studybook</Link><b>/</b><span>{payload.module.title}</span></div><div className="toolbar-actions"><button className={bookmarked ? "selected" : ""} onClick={toggleBookmark} aria-label={bookmarked ? "Remove bookmark" : "Bookmark this chapter"}>{bookmarked ? "★" : "☆"}</button><button onClick={() => downloadPdf("module")} disabled={!!exporting}>{exporting === "module" ? "Preparing…" : "Print module"}</button><button className="primary-button" onClick={() => downloadPdf("page")} disabled={!!exporting}>{exporting === "page" ? "Preparing…" : "Print page"}</button></div></header>
    <article className="reader-article"><div className={`chapter-kicker ${payload.page.track}`}><span>{String(payload.module.order).padStart(2, "0")}</span>{payload.module.title.toUpperCase()}</div><h1>{payload.page.title}</h1><p className="standfirst">{payload.page.summary}</p><div className="page-meta"><span><b>LEVEL</b>{payload.page.level}</span><span><b>CHAPTER</b>{payload.page.order} of {payload.module.pages.length}</span><span><b>REVIEWED</b>{payload.page.reviewedAgainst}</span></div>{payload.page.objectives.length > 0 && <div className="learning-card"><span>✦</span><div><b>Learning objectives</b><ul>{payload.page.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul></div></div>}<div className="markdown-body" onClick={handleMarkdownClick} dangerouslySetInnerHTML={{ __html: payload.page.html }} /><section className="source-list"><h2>Official sources</h2><ol>{payload.page.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a></li>)}</ol></section><div className="completion-row"><label><input type="checkbox" checked={completed} onChange={toggleComplete} /> Mark chapter as read</label><span>Last reviewed {payload.page.lastReviewed}</span></div><footer className="page-navigation">{payload.previous ? <Link to={`/read/${payload.previous.slug}`}><small>PREVIOUS</small><b>← {payload.previous.title}</b></Link> : <span />}{payload.next ? <Link to={`/read/${payload.next.slug}`} className="next"><small>NEXT</small><b>{payload.next.title} →</b></Link> : <Link to="/"><small>TRACK COMPLETE</small><b>Return home →</b></Link>}</footer></article>{lightbox && <div className="image-lightbox" role="dialog" aria-modal="true" aria-label="Expanded chapter image"><button aria-label="Close expanded image" onClick={() => setLightbox(null)}>×</button><img src={lightbox.src} alt={lightbox.alt} /></div>}</div>;
}

function Search() {
  const [params, setParams] = useSearchParams(); const query = params.get("q") || ""; const track = params.get("track") || ""; const level = params.get("level") || "";
  const [results, setResults] = useState<SearchResult[]>([]); const [loading, setLoading] = useState(false);
  useEffect(() => { if (!query) { setResults([]); return; } setLoading(true); api.search(query, track, level).then((data) => setResults(data.results)).finally(() => setLoading(false)); }, [query, track, level]);
  const update = (key: string, value: string) => { const next = new URLSearchParams(params); if (value) next.set(key, value); else next.delete(key); setParams(next); };
  return <div className="utility-page"><p className="eyebrow">LIBRARY SEARCH</p><h1>Find a concept</h1><form className="large-search" onSubmit={(event) => { event.preventDefault(); const form = new FormData(event.currentTarget); update("q", String(form.get("q") || "")); }}><input name="q" defaultValue={query} placeholder="Try ‘sharing rules’ or ‘bulkification’" aria-label="Search query" /><button>Search</button></form><div className="filters"><label>Track<select value={track} onChange={(event) => update("track", event.target.value)}><option value="">All tracks</option><option value="common">Foundation</option><option value="administrator">Administrator</option><option value="developer">Developer</option></select></label><label>Level<select value={level} onChange={(event) => update("level", event.target.value)}><option value="">All levels</option><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label></div>{loading ? <p>Searching…</p> : <div className="result-list">{query && <p className="result-count">{results.length} results for “{query}”</p>}{results.map((result) => <Link to={`/read/${result.slug}`} key={result.id}><div><span>{result.track} · {result.moduleTitle}</span><h2>{result.title}</h2><p dangerouslySetInnerHTML={{ __html: result.excerpt }} /></div><b>→</b></Link>)}{query && !results.length && <div className="empty-state"><b>No matching chapters</b><p>Try a broader term or remove a filter.</p></div>}</div>}</div>;
}

function Bookmarks() {
  const { book, state } = useStudybook(); const pages = useMemo(() => book?.modules.flatMap((module) => module.pages.map((page) => ({ ...page, module }))).filter((page) => state.bookmarks.includes(page.id)) || [], [book, state.bookmarks]);
  return <div className="utility-page"><p className="eyebrow">YOUR LIBRARY</p><h1>Bookmarks</h1><p className="page-intro">Keep important architecture decisions, patterns, and reference chapters within reach.</p><div className="bookmark-grid">{pages.map((page) => <Link key={page.id} to={`/read/${page.slug}`}><span>{page.module.track} · {page.module.title}</span><h2>{page.title}</h2><p>{page.summary}</p><b>Open chapter →</b></Link>)}{!pages.length && <div className="empty-state"><b>No bookmarks yet</b><p>Use the star on any chapter to save it here.</p></div>}</div></div>;
}

function Settings() {
  const { state, setState } = useStudybook();
  const settings = state.settings;
  const importRef = useRef<HTMLInputElement>(null);
  const update = async (patch: Partial<StudyState["settings"]>) => {
    const next = { ...settings, ...patch };
    setState((current) => ({ ...current, settings: next }));
    await api.settings(patch);
  };
  const downloadBackup = () => {
    const blob = new Blob([api.exportBackup()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `salesforce-studybook-backup-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };
  return <div className="utility-page settings-page"><p className="eyebrow">PERSONALIZE</p><h1>Reading settings</h1><section><h2>Appearance</h2><div className="setting-row"><div><b>Theme</b><p>Choose the page and interface colors.</p></div><div className="segmented">{(["light", "dark", "system"] as const).map((theme) => <button className={settings.theme === theme ? "active" : ""} key={theme} onClick={() => update({ theme })}>{theme}</button>)}</div></div><div className="setting-row"><div><b>Text size</b><p>Scale chapter text without changing navigation.</p></div><input aria-label="Text size" type="range" min="0.9" max="1.25" step="0.05" value={settings.fontScale} onChange={(event) => update({ fontScale: Number(event.target.value) })} /></div><div className="setting-row"><div><b>Reading width</b><p>Control the maximum line length.</p></div><input aria-label="Reading width" type="range" min="640" max="900" step="20" value={settings.readingWidth} onChange={(event) => update({ readingWidth: Number(event.target.value) })} /></div></section><section><h2>Local backup</h2><div className="setting-row"><div><b>Export your progress</b><p>Download bookmarks, reading history, completion, and preferences.</p></div><button className="outline-button" onClick={downloadBackup}>Export JSON</button></div><div className="setting-row"><div><b>Import a backup</b><p>Replace browser state with a compatible local backup.</p></div><button className="outline-button" onClick={() => importRef.current?.click()}>Choose file</button><input ref={importRef} hidden type="file" accept="application/json" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; await api.importBackup(JSON.parse(await file.text())); location.reload(); }} /></div></section></div>;
}

function ErrorPage({ title, detail }: { title: string; detail: string }) { return <div className="utility-page"><p className="eyebrow">LOCAL LIBRARY</p><h1>{title}</h1><p className="page-intro">{detail}</p><Link className="primary-link" to="/">Return to the studybook</Link></div>; }
function NotFound() { return <ErrorPage title="This page is not in the index" detail="The address may be outdated, or the chapter may have moved." />; }
