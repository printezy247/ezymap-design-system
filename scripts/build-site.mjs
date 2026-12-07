#!/usr/bin/env node
// Generates the site-level files at the repo root: robots.txt and sitemap.xml.
// docs/meta.json is the page registry (one entry per public page). Pages.yml
// copies these files into _site/, next to the deployed docs/ tree.
// Run: node scripts/build-site.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const meta = JSON.parse(readFileSync(join(root, "docs/meta.json"), "utf8"));
const base = meta.baseUrl.replace(/\/$/, "");

// Last git commit date for a file; falls back to omitting lastmod on shallow clones.
const lastmod = (file) => {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { cwd: root, encoding: "utf8" }).trim() || null;
  } catch {
    return null;
  }
};

const urls = meta.pages
  .map((p) => {
    const loc = `${base}${p.url}`;
    const lm = lastmod(p.file);
    return `  <url><loc>${loc}</loc>${lm ? `<lastmod>${lm}</lastmod>` : ""}</url>`;
  })
  .join("\n");

writeFileSync(
  join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
);
writeFileSync(
  join(root, "robots.txt"),
  `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`
);
console.log(`site: ${meta.pages.length} URLs in sitemap, robots.txt written`);
