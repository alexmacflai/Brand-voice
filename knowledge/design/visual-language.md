---
kind: doc
description: The brand voice site's art direction, taken from Dictionary, and how colour, type, shape, logos and motion are used.
---

# Visual language

## Art direction

Calm, editorial and monochrome. It started from Alex's Dictionary app (soft rounded surfaces, pill chips, a literary serif, springy motion) and, after Alex's review on 2026-12-05, takes these cues from Stoic's website without copying its type or tokens: soft details with sharp contrast, chunky buttons, no shadows, cool neutrals and spacious padding.

## Elements

- **Colour:** cool grey page, white cards and near-black ink in light mode; near-black page and charcoal cards in dark mode. No site accent. Brand colours appear only on logo tiles. Logo tile corners are 28% of the width at every size.
- **Type:** Newsreader (variable, bundled) at weight 500 for headings, brand names and quoted lines; the system sans-serif (SF Pro on Apple devices) for everything else. Micro labels are 10.5px uppercase sans with wide tracking, for metadata only, not eyebrows.
- **Shapes:** 32px corners on cards, 20px on tiles. Chunky pill buttons (54px) and filled pill chips. No shadows and no borders: surfaces separate by colour.
- **Logos:** marks from Simple Icons on a tile filled with the brand colour, always. Brands without a mark get a serif italic monogram.
- **Illustration:** see below; where it is used is in [components.md](components.md#illustrations).
- **Motion:** content rises in with a short stagger; springs for presses and markers; opening a brand, the whole card grows into the page's heading block, cross-fading the whole way with the logo held in place, and shrinks back on return; everything else cross-fades in 180ms, and entrance animations play on the first visit only. Tokens are in [src/styles/global.css](../../src/styles/global.css).

## Illustration

**Editorial, simple, human, a little wry.** Each drawing is a speech bubble, because the site is about voice, acting out one end of a scale with a gesture or prop: a bow tie for formal, a backwards cap for casual, a tipped hat for respectful, a tongue out for irreverent.

- One ink line, 2.4 units on a 96-unit box, round caps and joins, like a quick pen sketch.
- One flat fill, the surface colour, so each drawing has a body against the page. Solid ink only for small props.
- Slightly off-axis: tilts of up to 10 degrees, never perfect symmetry. The left end of a scale sits straighter than the right.
- No colour, gradients, shading, faces with features or lettering. No detail smaller than the stroke.
- The pair for a scale is read side by side, so the difference between them carries the meaning.

Drawings live in `src/components/ScaleArt.astro`. New ones follow these rules rather than any other site's illustrations.

## Wordmark

"brand voice" in the serif at weight 500, lowercase, with no full stop. An earlier version ended in a full stop, which echoed Stoic's wordmark too closely.

## Sources

The tokens in `global.css` are the source of truth. There are no design files yet.
