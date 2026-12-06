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
- **Shapes:** 32px corners on cards, logo tiles at 28% of their width. Chunky pill buttons (54px) and filled pill chips. No shadows and no borders: surfaces separate by colour, and dividers are a 1.5px line in `surface-2`.
- **Logos:** marks from Simple Icons on a tile filled with the brand colour, always. Brands without a mark get a serif italic monogram.
- **Illustration:** see below; where it is used is in [components.md](components.md#illustrations).
- **Motion:** Material 3's motion system ([motion.md](motion.md)); content rises in with a short stagger; expressive springs for hovers, presses and markers; opening a brand, the card's box grows into the page's heading block while its contents fade through, logo held, and shrinks back on return; every page change fades through, and entrance animations play on the first visit only.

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

## Tokens

Every value comes from a token in `src/styles/global.css` (motion from `motion.css`); components and pages use the tokens, never raw numbers, colours or curves. Each group is a short scale, so choosing a value means choosing a step:

- **Colour:** `--bg`, `--surface`, `--surface-2`, `--ink`, `--ink-2`, `--ink-3`, which change with the theme, and `--black` and `--white`, which don't, for marks on a brand colour. `--edge` is the faint ring for tiles; `--focus` the focus ring.
- **Type:** sans `--text-micro` to `--text-xl` (10.5 to 19px), serif `--title-sm/md/lg` (24, 30, 38px) and `--display-sm`, `--display`, `--display-lg`, which scale with the window.
- **Space:** `--space-2xs` to `--space-4xl` (4, 8, 12, 16, 24, 32, 48, 64, 96px), and by job: `--pad` inside cards, `--section` between sections, `--page-top`, `--gutter`, `--column` and `--measure`.
- **Shape and size:** `--r-lg`, `--r-sm`, `--r-xs`, `--r-logo`, `--pill`, `--stroke`, `--icon-stroke`; `--control-lg`, `--control`, `--control-sm`, `--icon-*`, `--logo-*`.
- **Motion:** see [motion.md](motion.md#tokens).

There are two breakpoints, 760px (columns stack) and 560px (phone), since CSS can't put a token in a media query. Layout-only numbers, such as a grid's minimum column, stay where they are used. There are no design files yet.
