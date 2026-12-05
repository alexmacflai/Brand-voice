---
kind: report
description: A candid audit of the site's design after the first restyle, done 2026-12-05 at Alex's request, and what was changed.
---

# Design audit, round 2

## Summary

The bones are right: a quiet frame, colour only on logos, chunky flat controls and generous space. What let it down was a handful of amateur details (a blob that meant nothing, traits styled as buttons inside links, three different column widths on one page, grey text for things that matter), two near-copies of Stoic (the full stop after the wordmark and headlines, and bold black blobs as illustration) and page transitions that replayed entrance animations and morphed text. All of those are fixed in the same pull request. The rules that came out of it are in [components.md](../design/components.md), [visual-language.md](../design/visual-language.md) and [principles.md](../design/principles.md).

## What is good

- **Colour discipline.** Only logos carry colour, so a page of brands reads as a page of brands.
- **Controls.** 54px pill buttons and filled chips are easy to hit and clearly interactive.
- **Labelling.** Every entry says whether it is a published guide or our analysis, and every example says whether it is quoted.
- **Brand page order.** Opening with the brand's own line makes the page about the brand, not about us.
- **Filters in the URL.** A filtered view can be shared and survives going back.

## What was amateur

| Problem | Why it hurt | Change |
|---|---|---|
| Voice-shape blob on cards, brand pages and the taxonomy page | Five scores folded into one outline cannot be read back; it looked like decoration pretending to be data | Removed everywhere |
| Traits as grey chips inside a card that is a link | They looked like buttons but did nothing; four of them wrapped into a ragged second row | Plain text list, "Warm · Plainspoken" |
| Source label as a tiny grey micro label in the card footer | The most important fact about an entry was the quietest thing on the card | Tag at the top right, with a tooltip |
| Card summaries cut off with an ellipsis | Truncated sentences read as broken | Full summary; they are one sentence |
| Brand page centred at the top, then left-aligned at three widths below | Nothing lined up, so the page looked assembled rather than designed | One 800px column, everything left-aligned |
| Source note on the brand page at 14px in light grey | Breaks our own "no mid-grey for anything that matters" rule | 15px in the secondary ink |
| Scales on the brand page with both ends in grey | The reader had to find the dot to know which way a brand leans | The end it leans towards is set in ink |
| Orphaned last words ("with you.", "eye.") | Small, but the kind of thing people notice | `text-wrap: pretty` and `balance` on ledes and quotes |
| An empty row that held only "11 of 11" | Wasted a row and pushed brands down | The count sits on the row of popular traits |

## What was unnecessary

- The intro card on the taxonomy page explaining the blob, and the blob beside every scale.
- The name morph between card and brand page: the text grew from 30px left-aligned to 104px centred, which stretched mid-flight.
- Entrance animations on every navigation: going back to the list made every card fade in again.

## Too tight, too wide

- **Too tight:** card padding (24px) against 32px elsewhere; now 28px. The gap between the filter row and the grid (8px); now 20px. Trait chips on cards (28px tall); now text.
- **Too wide:** the home lede wrapped at 30em, leaving one word on the second line; now 36em. The brand page used 880px for cards and 38em for prose; now one 800px column, with prose at 36em inside it.
- **Still wide by choice:** the search field spans the grid. It lines up with the cards beneath it, which matters more than a shorter field.

## Copying Stoic

The brief was to take Stoic's qualities, not its look. Two things crossed the line and are gone: the full stop after "brand voice" and after headlines, and bold black blob shapes as the site's illustration. Centred hero text was also closer to Stoic than it needed to be; headings are now left-aligned. What stays is generic to the brief: flat pill buttons, no shadows, cool greys, generous space. The new illustrations follow our own written style, not Stoic's.

## Transitions

Three causes of flicker, all fixed:

1. Entrance animations replayed on every client-side navigation. They now play on the first visit only.
2. The brand name and the blob morphed between pages. Only the logo moves now, and its corner radius is a share of its width, so it keeps its shape while it grows.
3. Returning to a filtered list showed every brand for a moment before the filters ran. Filters now apply as soon as the new page is in the DOM, before it is shown.
