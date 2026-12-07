#!/usr/bin/env node
// Captures golden-mascot turntable stills (used by the PDF depth page) with
// headless Chrome screenshots of decks/turntable.html at fixed angles.
// Usage: node scripts/capture-turntable.mjs [angles, comma separated]
// Run outside the sandbox when socket() is restricted.
import { mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const angles = (process.argv[2] ?? "0,45,90,135,180,225,270,315").split(",").map((a) => a.trim());
const outDir = join(root, "assets/3d/turntable");
mkdirSync(outDir, { recursive: true });

const chrome = ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium"].find((p) => existsSync(p));
if (!chrome) {
  console.error("no Chrome/Chromium binary found");
  process.exit(1);
}

// file:// blocks the GLB fetch inside Chrome, so pass a served base URL:
//   node scripts/capture-turntable.mjs 0,45 http://127.0.0.1:8137
const baseUrl = process.argv[3];
const page = baseUrl
  ? `${baseUrl.replace(/\/$/, "")}/decks/turntable.html`
  : pathToFileURL(join(root, "decks/turntable.html")).href;
for (const angle of angles) {
  const out = join(outDir, `angle-${String(angle).padStart(3, "0")}.png`);
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--disable-crash-reporter",
      "--disable-breakpad",
      "--hide-scrollbars",
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      `--user-data-dir=${join(process.env.TMPDIR ?? "/tmp", `chrome-tt-${process.pid}`)}`,
      "--window-size=1200,1200",
      "--virtual-time-budget=12000",
      `--screenshot=${out}`,
      `${page}?angle=${angle}`,
    ],
    { stdio: ["ignore", "ignore", "pipe"] }
  );
  console.log(`still: ${out}`);
}
