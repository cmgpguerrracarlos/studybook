// @vitest-environment jsdom
import "./setup";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../../src/client/App";

const modules = [
  {
    id: "foundation-platform",
    title: "Platform Foundations",
    summary: "Understand the shared platform model.",
    track: "common",
    level: "beginner",
    order: 1,
    pages: [{ id: "common-01", slug: "platform-foundations", title: "Platform Foundations", summary: "Learn the platform layers.", level: "beginner", order: 1 }],
  },
  {
    id: "security-sharing",
    title: "Security and Sharing",
    summary: "Configure access safely.",
    track: "administrator",
    level: "intermediate",
    order: 9,
    pages: [{ id: "admin-09-01", slug: "layered-access-model", title: "The Layered Access Model", summary: "Reason about effective access.", level: "beginner", order: 1 }],
  },
  {
    id: "apex-language",
    title: "Apex Language",
    summary: "Build transactional services.",
    track: "developer",
    level: "intermediate",
    order: 18,
    pages: [{ id: "dev18-01", slug: "apex-runtime-and-types", title: "Apex Runtime and Types", summary: "Understand Apex execution.", level: "beginner", order: 1 }],
  },
] as const;

const book = { release: "Winter '26", modules };
const readerPage = {
  page: {
    id: "admin-09-01",
    slug: "layered-access-model",
    title: "The Layered Access Model",
    summary: "Reason from licenses through record access.",
    module: "security-sharing",
    moduleTitle: "Security and Sharing",
    track: "administrator",
    level: "beginner",
    order: 1,
    html: '<h2 id="capability">Capability before visibility</h2><p>Object permissions and sharing answer different questions.</p>',
    objectives: ["Explain each access layer", "Diagnose effective access"],
    tags: ["security", "sharing"],
    certifications: ["Platform Administrator"],
    reviewedAgainst: "Winter '26",
    lastReviewed: "2026-08-15",
    sources: [{ title: "Manage Users and Data Access", url: "https://help.salesforce.com/s/articleView?id=sf.users_manage_access.htm&type=5" }],
  },
  module: modules[1],
  previous: { id: "common-01", slug: "platform-foundations", title: "Platform Foundations", summary: "Learn the platform layers.", level: "beginner", order: 1 },
  next: { id: "admin-09-02", slug: "permission-set-design", title: "Permission Set Design", summary: "Compose access.", level: "intermediate", order: 2 },
};

const staticContent = {
  release: "Winter '26",
  book,
  pages: { "layered-access-model": readerPage },
  searchIndex: [{
    id: "admin-09-01",
    slug: "layered-access-model",
    title: "The Layered Access Model",
    summary: "Reason about effective access.",
    level: "beginner",
    order: 1,
    moduleTitle: "Security and Sharing",
    track: "administrator",
    tags: ["security", "sharing"],
    text: "object permissions and sharing work together",
  }],
};

function jsonResponse(value: unknown, status = 200): Response {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function installFetchMock() {
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url === "/studybook-content.json") return jsonResponse(staticContent);
    return jsonResponse({ message: `Unhandled test request: ${url}` }, 500);
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function renderAt(path: string) {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

describe("Salesforce Studybook client routes", () => {
  beforeEach(() => {
    localStorage.clear();
    installFetchMock();
  });

  it("renders all three learning routes on the home page", async () => {
    renderAt("/");

    expect(await screen.findByRole("heading", { name: /learn the platform/i })).toBeInTheDocument();
    const paths = screen.getByText("CHOOSE A PATH").closest("section");
    expect(paths).not.toBeNull();
    expect(within(paths as HTMLElement).getByText("Foundation")).toBeInTheDocument();
    expect(within(paths as HTMLElement).getByText("Administrator")).toBeInTheDocument();
    expect(within(paths as HTMLElement).getByText("Developer")).toBeInTheDocument();
    expect(screen.getByLabelText("Start Administrator track")).toHaveAttribute("href", "/read/layered-access-model");
  });

  it("shows mocked search results and preserves the chapter link", async () => {
    renderAt("/search?q=sharing");

    expect(await screen.findByText("1 results for “sharing”")).toBeInTheDocument();
    const result = within(screen.getByRole("main")).getByRole("link", { name: /the layered access model/i });
    expect(result).toHaveAttribute("href", "/read/layered-access-model");
    expect(within(result).getByText("sharing")).toHaveProperty("tagName", "MARK");
  });

  it("renders chapter HTML, official source, and adjacent chapter links", async () => {
    renderAt("/read/layered-access-model");

    expect(await screen.findByRole("heading", { level: 1, name: "The Layered Access Model" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Capability before visibility" })).toBeInTheDocument();
    expect(screen.getByText("Object permissions and sharing answer different questions.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Manage Users and Data Access" })).toHaveAttribute("href", expect.stringContaining("help.salesforce.com"));
    const chapter = screen.getByRole("article");
    expect(within(chapter).getByRole("link", { name: /platform foundations/i })).toHaveAttribute("href", "/read/platform-foundations");
    expect(within(chapter).getByRole("link", { name: /permission set design/i })).toHaveAttribute("href", "/read/permission-set-design");
    expect(JSON.parse(localStorage.getItem("salesforce-studybook-static-state-v1") || "{}").reading[0].pageId).toBe("admin-09-01");
  });

  it("renders the empty bookmarks state", async () => {
    renderAt("/bookmarks");

    expect(await screen.findByRole("heading", { name: "Bookmarks" })).toBeInTheDocument();
    expect(screen.getByText("No bookmarks yet")).toBeInTheDocument();
    expect(screen.getByText("Use the star on any chapter to save it here.")).toBeInTheDocument();
  });
});
