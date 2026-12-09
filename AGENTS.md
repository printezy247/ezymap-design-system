# EzyMap design system: project notes

- `website_sam` (`/mnt/hdd/storage/projects/home/website_sam`, github.com/printezy247/website_sam) is a **separate project, reference only**. Do not treat it as part of this repo's scope, roadmap, or pending work.
- Tokens: edit `tokens/tokens.json`, then run `node scripts/build-tokens.mjs` to regenerate `tokens.css`, `tokens.ts` and `tailwind-preset.js`.
- Docs/preview site: GitHub Pages via `.github/workflows/pages.yml`, published from `main`. Live at https://printezy247.github.io/ezymap-design-system/ (`docs/` plus root-level `preview-v2.html` / `preview-v3.html`).
- **White ground, always.** Every new surface (pages, posters, decks, PDFs, signal visuals, chat assets) uses the light theme: set `data-theme="light"` (or the light tokens directly: `#ffffff` background, `#1d1d1f` foreground, `#0f7a4a` primary green, `#765919` accent gold). The dark root defaults in `tokens.css` are legacy only; never use them for new work, and never generate marketing or feed visuals on a dark background.
- **No em dashes in copy.** Never use the em dash (—) in any visible copy: titles, headlines, body, captions, alt text, chips, footers. Rewrite the sentence around it (comma, full stop, colon, parentheses or a line break). Applies to every output: UI, posters, decks, PDFs, images, social copy.
- Workflow: commit on every phase, skip CI and actions (run CI locally with `act`), squash merge, clear all branches to `main` when all tasks done, report what's shipped to preview for future tasks.
