---
kind: doc
description: The site's reusable components, and when to use cards, logos, tags, tooltips, illustrations, micro labels and filters, and why.
tags: [principles]
---

# Components

Decisions from Alex's design audits on 2026-12-05 and 2026-12-06. Each rule says when to use the component and when not to.

## Building blocks

Every repeated piece of interface is one component or one shared class, so it looks and moves the same everywhere (Alex, 2026-12-06: "100% consistency"). Use these rather than restyling a copy; if a new need doesn't fit, change the shared one.

| Need | Use |
|---|---|
| A brand that opens its page | `BrandCard` (full in the list, `compact` for Similar voices) |
| A scale, read or set | `Scale` (`input` in the filters, a `value` on brand pages) |
| Verified or Analysis | `SourceTag` (`tip` where nothing nearby explains it) |
| A brand's logo | `Logo` |
| An interface icon | `Icon`: one line weight, sized by `--icon-*` |
| A hint on hover or focus | `data-tip` (see Tooltips); never `title` |
| One thing on a surface | `.card`; `a.card` lifts and presses |
| Buttons, chips, quiet links | `.btn`, `.btn.primary`, `.chip`, `.chip.small`, `.ghost`, `.link` |
| Text styles | `.display`, `.title-lg/md/sm`, `.lede`, `.note`, `.subhead`, `.micro`, `.sr-only` |
| Page rhythm | `.sections`, `.flow`, `.divided` |

Components are in `src/components/`; shared classes and every token are in `src/styles/global.css`. Pages only lay things out: they set no colours, sizes or motion of their own.

Controls take the next surface up from what they sit on: white on the page, grey inside a card. `--fill` and `--fill-hover` do this, so a chip or button never picks its own background. Anything that can be on (a pressed chip, an open Filters button, the chosen source) is ink with page-coloured text.

## Cards

A card is a white surface with 32px corners and padding from `--pad`. It says "this is one thing". Use a card only for:

- **One object you can act on as a whole**, such as a brand in the grid. The whole card is the link.
- **A self-contained instrument**, such as the scales and traits on a brand page.
- **Panels read against each other**, such as Do and Don't side by side.
- **A control surface that opens on demand**, such as the filters panel.

Never put prose, headings, metadata, a page intro or a whole page section in a card. These sit on the page and are grouped by space and type size, as Stoic's site does. A page that is all cards has no hierarchy: when everything is boxed, nothing stands out, and the padding of each box eats the space that should separate ideas.

Never nest cards. Inside a card, group with space or a `surface-2` fill, not another card. Inside a card that is a link, nothing may look like a button: trait chips on brand cards are flat, with no hover state.

## Logos

Every brand should show its real logo; a serif monogram is the last resort. Marks come from Simple Icons first, drawn in white or near-black on the brand colour, whichever contrasts. Otherwise the brand's own icon is fetched from its site into `public/logos/` by `scripts/fetch-logos.mjs`: a touch icon fills the tile, and a vector mark sits on white. When a site only has tiny favicons, the script takes the brand's logo from Wikidata, then the logo in the site's header; these wordmarks (`<slug>.mark.<ext>`) sit whole on white. A white logo drawn for a dark header is shown in ink (`.ink.`). Hand-picked logos go in the script's `picked` list. Never use a generated letter from a favicon service: that is a monogram pretending to be a logo. Colour is the fastest way to recognise a brand, touch screens have no hover, and on a monochrome site colour already means "this is a brand". Hover adds motion only. Near-black tiles get an inset ring in dark mode so they keep an edge.

## Source tag

Each brand card says up front where the entry comes from: **Verified**, with a verified badge, when it is checked against the brand's own published guide, or **Analysis** when it is our reading of public copy. Both are plain text in the same colour with no underline; the badge alone tells them apart (Alex, 2026-12-05: "Published guide" was too long). The brand page opens its note with the same label in bold. Neither is a chip: chips are for traits, which you can filter by. The label must make sense without its tooltip, since touch screens never show it, and the tooltip text is also in the markup for screen readers.

## Tooltips

There is one tooltip, `src/components/Tooltip.astro`, and any element with `data-tip` gets it. The browser's own `title` tooltip is never used: it looked and behaved differently from ours, side by side on the same page (Alex, 2026-12-06: "use one, with the same behaviour too").

- It follows the pointer and is centred on it, sitting wholly above it, or wholly below when there is no room above, and slides sideways only as far as the window edge needs.
- Keyboard focus shows it over the focused element, by the same rules. Escape hides it.
- It fades in after a short hover delay and out at once, on the motion tokens.
- It never appears on touch, so it may only repeat what is said elsewhere. Give the element the same text for screen readers, with `aria-description` or a `.sr-only` span.

## Similar voices

Each brand page ends with up to four brands that sound alike: no scale more than one step apart and two steps at most in all (`src/lib/similar.ts`). "Really similar" was Alex's bar, so a brand with no close match shows none rather than a loose one. Each card says how the voice differs, in the scales' own words.

## Illustrations

Spot illustrations explain ideas; they never decorate a brand. They are used for the ends of each scale on the taxonomy page, and nowhere they would compete with data or a brand's own marks. The style is defined in [visual-language.md](visual-language.md#illustration). Traits are not illustrated: sixteen adjectives drawn small turn into clip art, and the word with its one-line meaning reads faster.

A data-drawn "voice shape" blob was tried and removed: five scores folded into one outline could not be read back, so it looked like decoration pretending to be data.

## Micro labels

Micro labels (small uppercase sans) are for metadata and status: verified or analysis, quoted or illustrative, the count of results. They are not eyebrows above headings. A heading that needs an eyebrow to make sense needs a better heading. Use one only when it adds a fact the heading cannot carry.

## Search and filters

Search is always visible: most people arrive knowing a brand's name. Next to it, the most useful traits are one tap away. A trait is exposed when it matches at least two brands and no more than 60% of them, so it is worth a tap and actually narrows the list; the five most common of those are shown. The rule runs at build time in `src/lib/quick.ts`, so the row changes as brands are added. Dimensions need explaining and source is a trust check rather than a taste, so both, with the full trait list, sit behind a Filters button that shows how many are active. Active filters that are not already visible stay on screen as removable chips, so hidden controls never hide state. Filters live in the URL so a filtered view can be shared, and Escape closes the panel.

## Page openings

The home page gives a title, one line, search and the popular traits, then brands in the first screen. Headings are left-aligned with the content below them, and headlines carry no full stop. Explanation lives on the taxonomy page, linked from the filters and the header. A brand page opens with the brand's own words before our analysis.
