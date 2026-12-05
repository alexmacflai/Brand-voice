---
kind: doc
description: When to use cards, logos, the voice shape, micro labels and filters on the brand voice site, and why.
tags: [principles]
---

# Components

Decisions from the design audit Alex asked for on 2026-12-05. Each rule says when to use the component and when not to.

## Cards

A card is a white surface with 32px corners and padding from `--pad`. It says "this is one thing". Use a card only for:

- **One object you can act on as a whole**, such as a brand in the grid. The whole card is the link.
- **A self-contained instrument or illustration**, such as the voice shape with its scales on a brand page.
- **Panels read against each other**, such as Do and Don't side by side.
- **A control surface that opens on demand**, such as the filters panel.

Never put prose, headings, metadata, a page intro or a whole page section in a card. These sit on the page and are grouped by space and type size, as Stoic's site does. A page that is all cards has no hierarchy: when everything is boxed, nothing stands out, and the padding of each box eats the space that should separate ideas.

Never nest cards. Inside a card, group with space or a `surface-2` fill, not another card.

## Logos

Logo tiles are always filled with the brand colour, with the mark in white or near-black, whichever contrasts. Colour is the fastest way to recognise a brand, touch screens have no hover, and on a monochrome site colour already means "this is a brand". Hover adds motion only. Near-black tiles get an inset ring in dark mode so they keep an edge.

## Voice shape

Each brand has a black blob with one lobe per dimension: the further from the middle, the louder that end of the scale. It is the site's illustration, in the spirit of Stoic's bold black shapes, but drawn from data, so it never invents art for a brand. Use it small on cards for comparing at a glance, and large with axes on the brand page and on the [taxonomy page](../../src/pages/about.astro). Always give it an accessible label listing the positions.

## Micro labels

Micro labels (small uppercase sans) are for metadata and status: published guide or analysis, quoted or illustrative, the count of results. They are not eyebrows above headings. A heading that needs an eyebrow to make sense needs a better heading. Use one only when it adds a fact the heading cannot carry.

## Search and filters

Search is always visible: most people arrive knowing a brand's name. Traits, dimensions and source sit behind a Filters button that shows how many are active. Active filters stay visible as removable chips beside the count, so hidden controls never hide state. Filters live in the URL so a filtered view can be shared, and Escape closes the panel.

## Page openings

The home page gives a title, one line and search, then brands in the first screen. Explanation lives on the taxonomy page, linked from the filters and the header. A brand page opens with the brand's own words before our analysis.
