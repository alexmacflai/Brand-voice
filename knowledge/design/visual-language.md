---
kind: doc
description: The brand voice site's art direction, taken from Dictionary, and how colour, type, shape, logos and motion are used.
---

# Visual language

## Art direction

Calm, editorial and monochrome, reusing the direction of Alex's Dictionary app: soft rounded surfaces, pill chips, a literary serif for headings, and short springy motion. Dictionary's references (Stoic, Apple Books, How We Feel) are in that repository's `knowledge/design/explorations/visual-direction/`.

## Elements

- **Colour:** warm off-white, white and greys in light mode; near-black surfaces in dark mode. No site accent. Brand colours appear only on logo tiles.
- **Type:** Newsreader (variable, bundled) for headings, brand names and quoted lines; the system sans-serif (SF Pro on Apple devices) for everything else. Micro labels are 10.5px uppercase sans with wide tracking.
- **Shapes:** 28px corners on cards, 18px on tiles, pills for chips and buttons, soft shadows instead of borders.
- **Logos:** monochrome marks from Simple Icons on a grey tile; the brand colour wells up from below on hover. Brands without a mark get a serif italic monogram.
- **Motion:** content rises in with a short stagger; springs for presses and markers; view transitions carry logo and name between pages. Tokens are in [src/styles/global.css](../../src/styles/global.css).

## Sources

The tokens in `global.css` are the source of truth. There are no design files yet.
