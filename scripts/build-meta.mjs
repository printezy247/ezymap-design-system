#!/usr/bin/env node
// Injects head metadata (title, description, canonical, Open Graph, Twitter,
// JSON-LD) into every page registered in docs/meta.json, between
// <!-- meta:start --> and <!-- meta:end --> markers. Also (re)writes the static
// token tables in docs/index.html between the token markers, so crawlers and
// no-JS readers get the real content.
// Run: node scripts/build-meta.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const readJson = (p) => JSON.parse(read(p));
const meta = readJson("docs/meta.json");
const tokens = readJson("tokens/tokens.json");
const base = meta.baseUrl.replace(/\/$/, "");
const ogImage = `${base}/assets/social/banner-og-1200x630.png`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const theme = tokens.color.themes[0].id;

// JSON-LD graph per page kind. One @graph on every page keeps entities identical.
const org = {
  "@type": "Organization",
  "@id": `${base}/#organization`,
  name: "EzyMap",
  url: `${base}/docs/`,
  logo: `${base}/assets/logos/ezymap-3d-appicon.svg`,
  sameAs: ["https://t.me/ezymap"],
};
const website = {
  "@type": "WebSite",
  "@id": `${base}/#website`,
  name: "EzyMap design system",
  url: `${base}/docs/`,
  publisher: { "@id": `${base}/#organization` },
  inLanguage: "en",
};
const software = {
  "@type": "SoftwareApplication",
  name: "EzyMap design system",
  applicationCategory: "DesignApplication",
  operatingSystem: "Web",
  description: meta.pages[0].description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@id": `${base}/#organization` },
};
const schemas = (page) => {
  const nodes = [org, website, ...(page.url === "/docs/" ? [software] : [])];
  nodes.push({
    "@type": page.schemaType ?? "WebPage",
    "@id": `${base}${page.url}#page`,
    url: `${base}${page.url}`,
    name: page.title,
    description: page.description,
    isPartOf: { "@id": `${base}/#website` },
    about: { "@id": `${base}/#organization` },
  });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }, null, 1).replace(/</g, "\\u003c");
};

let changed = 0;
for (const page of meta.pages) {
  let src = read(page.file);
  if (!/<!-- meta:start -->/.test(src)) {
    // First run: drop the hand-written title/description the block now owns,
    // then insert markers right before </head>.
    src = src
      .replace(/<title>[^<]*<\/title>\s*\n?/, "")
      .replace(/<meta name="description"[^>]*>\s*\n?/, "")
      .replace(/(\n?)(<\/head>)/, `\n<!-- meta:start -->\n<!-- meta:end -->\n$2`);
  }
  const block = `<!-- meta:start -->
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${base}${page.url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="EzyMap design system">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${base}${page.url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ogImage}">
<script type="application/ld+json">
${schemas(page)}
</script>
<!-- meta:end -->`;
  const next = src.replace(/<!-- meta:start -->[\s\S]*?<!-- meta:end -->/, block);
  if (next !== src) {
    writeFileSync(join(root, page.file), next);
    changed++;
  }
}

// Static token tables for docs/index.html (AEO: content must exist without JS).
const T = tokens;
const cssName = (n) => n.replace(/\./g, "\\.");
const val = (t) => (typeof t.value === "string" ? t.value : t.value[theme]);
const colours = T.color.tokens
  .map(
    (c) =>
      `<div class="sw"><div class="chip"><i style="background:var(--${cssName(c.name)})"></i></div><div class="meta"><b>${esc(c.name)}</b><code>${esc(val(c))}</code><p>${esc(c.usage ?? "")}</p></div></div>`
  )
  .join("");
const types = T.type.groups
  .flatMap((g) =>
    g.styles.map(
      (s) =>
        `<div class="type-row"><div class="tag"><b>${esc(s.name)}</b>${esc(s.fontSize)} / ${esc(s.lineHeight)} · ${esc(s.fontWeight)}</div><div class="sample ${esc(s.name)}">${esc(s.sample ?? s.name)}</div></div>`
    )
  )
  .join("");
const spaces = T.spacing.tokens
  .map((s) => `<div class="space-row"><span class="mono">${esc(s.name)}</span><span class="mono">${esc(s.value)}</span><span class="bar" style="width:${esc(s.value)}"></span></div>`)
  .join("");
const radii = T.radius.tokens
  .map((r) => `<div class="rad"><i style="border-radius:var(--${cssName(r.name)})"></i><span class="mono">${esc(r.name)} · ${esc(r.value)}</span></div>`)
  .join("");
const shadows = T.shadow.tokens
  .map((s) => `<div class="sh"><i style="box-shadow:var(--${cssName(s.name)})"></i><span class="mono">${esc(s.name)}</span></div>`)
  .join("");
const gradients = T.gradient.tokens
  .map((g) => `<div class="gr"><i style="background:var(--${cssName(g.name)})"></i><span class="mono">${esc(g.name)}</span></div>`)
  .join("");
const staticBlocks = { colours, types, spaces, radius: radii, shadow: shadows, gradient: gradients };

let index = read("docs/index.html");
for (const [id, html] of Object.entries(staticBlocks)) {
  // Match the container only while it is empty or holds our own marker block,
  // so nested divs inside the generated table are never mistaken for its end.
  const re = new RegExp(
    `(<(?:div)[^>]*id="${id}"[^>]*>)(?:<!-- token:${id}:start -->[\\s\\S]*?<!-- token:${id}:end -->|)(</div>)`
  );
  index = index.replace(re, `$1<!-- token:${id}:start -->${html}<!-- token:${id}:end -->$2`);
}
writeFileSync(join(root, "docs/index.html"), index);

// Markdown twins for answer engines: each public page gets a plain-text twin
// in docs/md/ with its title, description and readable content.
const mdDir = join(root, "docs/md");
mkdirSync(mdDir, { recursive: true });
const toMd = (html) => {
  const body = html
    .replace(/<head[\s\S]*?<\/head>/i, "")
    .replace(/<(script|style|svg|dialog|template)[\s\S]*?<\/\1>/gi, "")
    .replace(/<img[^>]*alt="([^"]*)"[^>]*>/gi, "![$1]")
    .replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, label) => `${label.trim()} (${href})`)
    .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => `\n${"#".repeat(Number(n))} ${t.trim()}\n`)
    .replace(/<(li)[^>]*>/gi, "\n- ")
    .replace(/<\/(p|div|section|header|footer|li|tr|table|details|summary)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n\n")
    .trim();
  return body;
};
let twinned = 0;
for (const page of meta.pages) {
  const html = read(page.file);
  const name = page.file.split("/").pop().replace(/\.html$/, "");
  const md = `# ${page.title}\n\n> ${page.description}\n\nCanonical: ${base}${page.url}\n\n${toMd(html)}\n`;
  writeFileSync(join(mdDir, `${name}.md`), md);
  twinned++;
}
console.log(`meta: ${changed}/${meta.pages.length} pages updated, ${Object.keys(staticBlocks).length} static token tables, ${twinned} markdown twins`);
