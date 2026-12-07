#!/usr/bin/env node
// Renders a deck HTML file to PDF with headless Chrome.
// Usage: node scripts/render-pdf.mjs decks/brand-sheet.html [out.pdf]
// Note: Chrome needs a real network namespace, so run this command outside the
// sandbox when the environment sandboxes socket() calls.
import { mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve, basename } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const input = resolve(process.argv[2] ?? join(root, "decks/brand-sheet.html"));
if (!existsSync(input)) {
  console.error(`missing deck: ${input}`);
  process.exit(1);
}
const output = resolve(process.argv[3] ?? join(root, "dist", `${basename(input, ".html")}.pdf`));
mkdirSync(dirname(output), { recursive: true });

const chrome = ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium"].find((p) => existsSync(p));
if (!chrome) {
  console.error("no Chrome/Chromium binary found");
  process.exit(1);
}

const profile = join(process.env.TMPDIR ?? "/tmp", `chrome-pdf-${process.pid}`);
execFileSync(
  chrome,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--disable-crash-reporter",
    "--disable-breakpad",
    "--no-pdf-header-footer",
    `--user-data-dir=${profile}`,
    `--print-to-pdf=${output}`,
    "--virtual-time-budget=8000",
    pathToFileURL(input).href,
  ],
  { stdio: ["ignore", "ignore", "pipe"] }
);
console.log(`pdf: ${output}`);
