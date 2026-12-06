---
kind: report
description: Audit of duplicated components, two tooltips and hardcoded values across the site, done 2026-12-06 at Alex's request, and what was changed.
---

# Consistency audit

## Summary

The site had two tooltips (the browser's grey `title` box on trait chips and scales, our dark pointer-following one on Verified and Analysis), the same pieces built twice on different pages, and close to a hundred raw numbers for colour, size, space and motion, including a second, hand-tuned set of motion curves alongside Material 3's. Everything found is fixed in the same pull request: one tooltip, seven shared components, one token set, and every motion on Material 3. The rules are in [components.md](../design/components.md#building-blocks), [visual-language.md](../design/visual-language.md#tokens) and [motion.md](../design/motion.md#tokens).

## Tooltips

| Found | Change |
|---|---|
| Trait chips in the filters and the popular row used `title`, the grey browser box | `data-tip`, with the same text as `aria-description` for screen readers |
| Scales on brand pages used `title` for the reading | `data-tip`, and the track is labelled for screen readers |
| The tooltip lived as an inline script in the layout and a style in the global sheet | One `Tooltip` component |
| Keyboard users never saw a tooltip | Focus shows it over the element; Escape hides it |
| Its fade used a raw 120ms delay and the old timing | `--hover-delay` and `--motion-fade` |

## Duplicated or missing components

| Found | Change |
|---|---|
| The 5-step scale built twice: filters (8px dots, 24px buttons, 128px track) and brand pages (6px dots, stretched track), with separate pole styles | `Scale` component, one geometry, `input` or reading |
| Brand card in the list and in Similar voices: two cards with different lift (4px, 3px) and their own radius and surface | `BrandCard`, full or `compact`, on the shared `.card` |
| Source label built twice, aligned two ways (flex gap, then a nudged inline icon) and the badge sized by a prop | `SourceTag`; the badge sizes with the text |
| Six inline SVG icons with stroke widths of 1.6 and 1.8 at sizes from 10 to 18px; the remove-filter icon was a string in JavaScript | `Icon`, one stroke, three sizes; the remove chip is a template |
| Filters panel, scales card and Do/Don't panels each set their own padding (var, 48px, 40px) and background | One `.card`, padding `--pad` |
| Header link and "All brands" were the same quiet pill link styled twice | `.ghost` |
| Five underlined links styled separately; the brand's domain link wasn't underlined at all | `.link` (and `.link.quiet` in grey text) |
| "Traits" in the filters and "Sources" on brand pages: the same small heading twice | `.subhead` |
| `.lede`, `.flow`, section gaps and divider lines defined per page, at different values | `.lede`, `.note`, `.flow`, `.sections`, `.divided` |
| A screen-reader-only class defined inside one page | `.sr-only`, global |
| Mobile chip size set only on the home page, so brand-page chips stayed bigger | `--control` changes at the phone breakpoint, everywhere |
| Popular chips, Filters button and Copy button each picked a background by hand; Copy was grey on the page while Filters was white | `--fill`: white on the page, grey in a card |

## Inconsistencies

| Found | Change |
|---|---|
| About page 860px wide, brand pages 800px | Both `--column` |
| Page titles at two sizes (76px home, 88px about) | Both `--display` |
| 19 fixed font sizes (10.5 to 64px) plus four separate `clamp()` display sizes | Seven sans, three serif and three display steps |
| Spacing in 23 values (2 to 96px) | Nine steps from 4 to 96px, plus `--pad`, `--section`, `--page-top`, `--gutter` |
| Four breakpoints (560, 640, 680, 760px) | Two: 760px and 560px |
| Hover lift of 2, 3 and 4px; press scale of 0.95, 0.96 and 0.985 | `--lift`, `--press`, `--press-surface` |
| Logo and illustration tilt on hover at 1.1 and 1.06 | `--wiggle` |
| Card-to-page morph hardcoded to the card's old 28px padding | Worked out from `--pad`, so it holds on phones too |
| "No brand sounds quite like that yet." ended in a full stop, against the headline rule | Removed |

## Hardcoded values

| Found | Change |
|---|---|
| `--spring`, `--ease` and 160, 320, 560ms beside Material 3's tokens, on every hover and entrance | Removed; seven job-named tokens built on Material 3 springs |
| Marker slide at 900ms with a 240ms + 70ms delay; line draw at 1.4s; stagger at 45ms | `--motion-settle`, `--motion-draw`, `--stagger` |
| `#0b0c0e`, `#ffffff`, `#fff` and two RGBA rings in the logo component | `--black`, `--white`, `--edge` |
| `--line`, defined and never used; `--r-md`, defined and never used | Removed |
| Raw radii (7px key cap) and stroke widths (1.4, 1.5px) | `--r-xs`, `--stroke` |

## Left as they are

Grid minimum column widths, the hand-drawn tick and dash in Do and Don't, and the illustration geometry are layout or drawing, not design decisions that repeat, so they stay where they are used. The Copy button's 1.6 seconds of "Copied" is a reading time, not motion, and is a named constant.
