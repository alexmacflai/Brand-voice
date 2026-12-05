---
kind: doc
description: The brand voice site's art direction, taken from Dictionary, and how colour, type, shape, logos and motion are used.
---

# Visual language

## Art direction

Calm, editorial and monochrome. It started from Alex's Dictionary app (soft rounded surfaces, pill chips, a literary serif, springy motion) and, after Alex's review on 2026-12-05, takes these cues from Stoic's website without copying its type or tokens: soft details with sharp contrast, chunky buttons, no shadows, cool neutrals and spacious padding.

## Elements

- **Colour:** cool grey page, white cards and near-black ink in light mode; near-black page and charcoal cards in dark mode. No site accent. Brand colours appear only on logo tiles.
- **Type:** Newsreader (variable, bundled) at weight 500 for headings, brand names and quoted lines; the system sans-serif (SF Pro on Apple devices) for everything else. Micro labels are 10.5px uppercase sans with wide tracking, for metadata only, not eyebrows.
- **Shapes:** 32px corners on cards, 20px on tiles. Chunky pill buttons (54px) and filled pill chips. No shadows and no borders: surfaces separate by colour.
- **Logos:** marks from Simple Icons on a tile filled with the brand colour, always. Brands without a mark get a serif italic monogram.
- **Illustration:** the voice shape, a black blob drawn from a brand's dimension scores. No stock or invented art. See [components.md](components.md).
- **Motion:** content rises in with a short stagger; springs for presses and markers; view transitions carry logo and name between pages. Tokens are in [src/styles/global.css](../../src/styles/global.css).

## Sources

The tokens in `global.css` are the source of truth. There are no design files yet.
