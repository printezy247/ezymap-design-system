# Contributing to the EzyMap design system

Thanks for working on EzyMap. This file is the workflow; `DESIGN.md` is the visual contract, `docs/voice.md` is the wording contract, and `LICENSE` is the legal one.

## Ground rules

- **EzyMap is the only brand.** Never introduce EzyAI or Macro Desk as a brand (Macro Bot is an EzyMap product with its own glyph).
- **One source of truth.** `tokens/tokens.json` is the only file you edit for tokens. Generated files are never edited by hand: `tokens/tokens.css`, `tokens/tokens.ts`, `tokens/tailwind-preset.js`, `tokens/tokens.studio.json`, `assets/manifest.json`, generated SVG/PNG, `docs/llms*.txt`, `docs/md/*`, `sitemap.xml`, `robots.txt`, and the token tables inside `docs/index.html`.
- **Fails closed.** A missing token or asset must error the build, not emit a partial system.
- **Honest data.** Every price and status in docs or previews is a labelled sample; never promise returns.
- **Motion is opt-out.** Every animation ships a `prefers-reduced-motion` fallback, and hidden-until-revealed states only apply under `html.js`.
- **Design checks.** `npm run detect:design` scans the docs and previews with Impeccable (config in `.impeccable/config.json`). Fix new findings in files you touch; add an ignore only with a documented reason.

## Workflow

1. Branch from `main` and **commit per phase** — small, reviewable commits, one per coherent step.
2. Run `npm run verify` locally before you push. It must end with `verify ok` (tokens → studio export → contract → meta → llms → site → all validators → link check). CI runs the same script in `.github/workflows/verify.yml`; per house workflow we do not wait on CI — run it locally instead.
3. **Squash merge** into `main`, then delete the branch so `main` stays the only branch.
4. GitHub Pages deploys from `main`; report what shipped to the preview so later tasks build on it.

## Changing tokens

1. Edit `tokens/tokens.json` (add or change the token, with a `usage` note — the note ships to Figma, the docs tables and `llms.txt`).
2. `npm run build:tokens && npm run build:studio` (or the full `npm run build`).
3. If a count in copy changed (colour tokens, components), update `scripts/gen-readme-svgs.py` (badge strip), the counts table in `docs/design-kit.html`, and any matching line in `README.md`.
4. `npm run verify`.

## Adding or changing a component

A component is complete when all of these are true:

- [ ] `components/react/<Name>.tsx` with typed props, exported from `components/react/index.ts`
- [ ] Declaration added to `components/index.d.ts`
- [ ] Vanilla implementation in `components/bundle.js` under `window.EzyMap.<Name>` (plus the `@ds-bundle` header manifest)
- [ ] Entry in `tokens/tokens.json` → `meta.components`
- [ ] `components/<Name>/README.md` with **Install**, **Use**, and explicit **Do / Don't** lines (usage guidance is what the READMEs are for — a component with no prohibition note is not finished)
- [ ] Live demo reachable from `docs/index.html` `#components`
- [ ] Reduced-motion fallback, `html.js` gating where content would otherwise be hidden, keyboard focus visible
- [ ] `npm run verify` green

## Adding a docs page

1. Create the page with `<!-- meta:start -->` / `<!-- meta:end -->` markers around the title block (copy `docs/glossary.html` as a template).
2. Register it in `docs/meta.json` (title + description feed the meta tags, the sitemap and the markdown twin).
3. Link it from the `docs/index.html` header nav and from the related-pages nav of sibling pages.
4. `npm run build` regenerates the meta block, the markdown twin in `docs/md/`, `llms.txt` and the sitemap.

## Wording

Follow `docs/voice.md`: sentence case, no emoji in UI or marketing, real figures in mono with a sample label, no return promises. New copy gets reviewed against it.

## Licence

By contributing you agree your contribution is used under the repository's `LICENSE` (proprietary, © EzyMap).
