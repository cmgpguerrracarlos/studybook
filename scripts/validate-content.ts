import path from "node:path";
import { loadContent } from "../src/server/content.js";

const contentDir = path.resolve(process.argv[2] || "content");
const pages = loadContent(contentDir);
const modules = new Map<string, typeof pages>();
const issues: string[] = [];

for (const page of pages) {
  const group = modules.get(page.meta.module) ?? [];
  group.push(page);
  modules.set(page.meta.module, group);
  const words = page.plainText.split(/\s+/).filter(Boolean).length;
  if (words < 200) issues.push(`${page.sourcePath}: chapter has only ${words} words (minimum 200)`);
  for (const source of page.meta.sources) {
    const url = typeof source === "string" ? source : source.url;
    const host = new URL(url).hostname.toLowerCase();
    const official = host === "salesforce.com" || host.endsWith(".salesforce.com") ||
      (host === "github.com" && /^\/(salesforce|forcedotcom)\//i.test(new URL(url).pathname));
    if (!official) issues.push(`${page.sourcePath}: source is not an official Salesforce domain: ${url}`);
  }
}

if (pages.length !== 161) issues.push(`Expected 161 chapters, found ${pages.length}`);
if (modules.size !== 23) issues.push(`Expected 23 modules, found ${modules.size}`);
for (const [moduleId, modulePages] of modules) {
  if (modulePages.length !== 7) issues.push(`Module '${moduleId}' has ${modulePages.length} chapters; expected 7`);
  const orders = modulePages.map((page) => page.meta.order).sort((a, b) => a - b).join(",");
  if (orders !== "1,2,3,4,5,6,7") issues.push(`Module '${moduleId}' has invalid chapter order: ${orders}`);
}

if (issues.length) {
  console.error(`Content validation failed with ${issues.length} issue(s):`);
  for (const issue of issues) console.error(`- ${issue}`);
  process.exitCode = 1;
} else {
  const counts = pages.reduce<Record<string, number>>((result, page) => {
    result[page.meta.track] = (result[page.meta.track] ?? 0) + 1;
    return result;
  }, {});
  console.log(`Content valid: ${pages.length} chapters across ${modules.size} modules.`);
  console.log(Object.entries(counts).map(([track, count]) => `${track}=${count}`).join(", "));
}
