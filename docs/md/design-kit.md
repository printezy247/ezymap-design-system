# Design kit · EzyMap

> The EzyMap designers kit: Tokens Studio JSON for Figma, brand sheet PDF, palette sheet and logo pack, with import steps and counts.

Canonical: https://printezy247.github.io/ezymap-design-system/docs/design-kit.html

![EzyMap design system] (./)
 Showcase (index.html)Desk (desk.html)Motion (motion.html)Studio (studio.html)Voice (voice.html)Glossary (glossary.html) 

 Designers kit

# Design kit

 Everything a designer needs to work on EzyMap in Figma or on paper, generated from the same tokens/tokens.json the code ships. One source, no drift.

 Figma 

## Tokens for Tokens Studio

 43 colours × 2 themes, 17 type styles, spacing, radii, gradients — import with the Tokens Studio plugin.

 tokens/tokens.studio.json (../tokens/tokens.studio.json)
 PDF 

## Brand sheet

 The one-page identity reference: palette, type, marks and usage rules, print-ready.

 decks/brand-sheet.pdf (../decks/brand-sheet.pdf)
 SVG 

## Palette sheet

 Every colour token as a labelled swatch with its value and usage note.

 docs/palette.svg (./palette.svg)
 SVG · PNG 

## Logo & asset pack

 Wordmarks, marks, product glyphs and mascot renders in every variant, catalogued in the asset manifest.

 assets/manifest.json (./index.html#logos)

## Import into Figma

- Install the Tokens Studio for Figma plugin in your file.

- Open the plugin → Load from file → choose tokens/tokens.studio.json from this repo.

- Pick a root: EzyMap Dark (the default product theme) or EzyMap Light (white surfaces for public pages). Each root is complete on its own.

- Apply colours as styles or variables. Type styles import as typography tokens; spacing and radii as dimensions.

 Honest limits. Figma has no equivalent for a few tokens, so they arrive as text ( type: other ) instead of being dropped: motion durations and easings, breakpoints, and multi-layer CSS shadows (copy the string into a Figma effect manually). The hero type style is responsive ( clamp() ) — set it to 60px on desktop frames, 32px on mobile.

## What is in the kit

 Layer Count Source Ships as 

 Colour tokens 43 × 2 themes tokens/tokens.json Figma colours, tokens.css , tokens.ts , Tailwind preset 

 Type styles 17 tokens/tokens.json Figma typography, CSS classes 

 Spacing · radii 14 · 8 tokens/tokens.json Figma dimensions 

 Gradients 7 tokens/tokens.json Figma gradients (radial as text) 

 Shadows · motion · breakpoints 8 · 11 · 4 tokens/tokens.json Documented values (CSS strings) 

 Logos, glyphs, 3D see manifest assets/manifest.json SVG, PNG, GLB 

## The rules travel with the kit

- EzyMap is the only brand. Never present EzyAI or Macro Desk as a brand.

- Green leads, gold accents. market-down is gold, never red; status-stop red lives only in SignalFlag.

- Sentence case for headings and buttons; uppercase only through label-caps , eyebrow and flag .

- Illustrative data is labelled. Every price and status in mockups is a sample, never real market data.

- Full contract: DESIGN.md · wording: docs/voice.md (https://github.com/printezy247/ezymap-design-system/blob/main/docs/voice.md) · hard rules: README.md .
