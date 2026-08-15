import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";
import hljs from "highlight.js";

function escapeCode(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
  })[character]!);
}

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
  highlight(code, language): string {
    const validLanguage = language && hljs.getLanguage(language) ? language : "plaintext";
    const highlighted = validLanguage === "plaintext"
      ? escapeCode(code)
      : hljs.highlight(code, { language: validLanguage }).value;
    return `<pre data-language="${escapeCode(validLanguage)}"><button class="copy-code" type="button">Copy</button><code class="hljs language-${escapeCode(validLanguage)}">${highlighted}</code></pre>`;
  },
});

const DIRECTIVES = new Set(["note", "warning", "best-practice", "mistake", "limit", "certification"]);

function expandDirectives(markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  const result: string[] = [];
  let active: string | undefined;
  for (const line of lines) {
    const opening = /^:::(\S+)\s*$/.exec(line);
    if (!active && opening) {
      if (!DIRECTIVES.has(opening[1])) {
        throw new Error(`Unsupported content directive: ${opening[1]}`);
      }
      active = opening[1];
      result.push(`> **${opening[1].replace(/-/g, " ").replace(/^./, (value) => value.toUpperCase())}:**`);
      continue;
    }
    if (active && line.trim() === ":::") {
      active = undefined;
      result.push("");
      continue;
    }
    result.push(active && line.trim() ? `> ${line}` : line);
  }
  if (active) throw new Error(`Unclosed content directive: ${active}`);
  return result.join("\n");
}

export function renderMarkdown(markdown: string): { html: string; plainText: string } {
  const rendered = md.render(expandDirectives(markdown));
  const html = sanitizeHtml(rendered, {
    allowedTags: [
      "p", "br", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "pre", "code",
      "strong", "em", "del", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td",
      "a", "img", "hr", "button", "span",
    ],
    allowedAttributes: {
      a: ["href", "title"],
      img: ["src", "alt", "title", "loading"],
      code: ["class"],
      pre: ["data-language"],
      button: ["class", "type"],
      span: ["class"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesByTag: { img: ["http", "https", "data"] },
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }, true),
      img: sanitizeHtml.simpleTransform("img", { loading: "lazy" }, true),
    },
  });
  const plainText = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, " ")
    .trim();
  return { html, plainText };
}
