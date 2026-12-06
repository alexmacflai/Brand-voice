---
kind: doc
description: The principles that settle design decisions for the brand voice site, and how designs are reviewed against them.
tags: [principles]
---

# Design principles

From Alex's brief on 2026-12-05: understated but clean, minimal, very polished, with small details, transitions, micro labels and micro-interactions. The visual language started from Alex's Dictionary project and was then pushed towards Stoic's website: it should read smart, confident and approachable.

## Quiet frame, brands in colour

The site is monochrome; colour belongs to the brands and appears only where a brand is the subject, such as its logo tile. This rules out an accent colour for the site, coloured buttons and decorative gradients.

## Detail on touch

The first look is calm. The care shows when you interact: a tag explains itself, the dimension markers slide into place, "Copy as Markdown" turns into "Copied", the count ticks over as filters change. This rules out animation that plays without a reason and effects that slow down browsing.

## Every claim is labelled

Micro labels say what something is and where it came from: verified or analysis, quoted or illustrative. This rules out unlabelled example lines and copy that implies a brand endorses us.

## Soft details, sharp contrast

Round corners, pills and generous space keep it friendly; near-black ink on white and cool grey keeps it crisp. Depth comes from colour steps, never shadows. This rules out drop shadows, hairline borders as decoration and mid-grey text for anything that matters.

## Space before boxes

Group with space and type first; use a card only when something is one object, as [components.md](components.md#cards) sets out. This rules out boxing prose, page intros and section headings.

## Motion explains, then gets out of the way

Transitions show where something came from: the brand card grows into the brand page, because the page is the card opened up (Alex, 2026-12-05). Motion follows Material 3's motion system, with its springs and tokens (Alex, 2026-12-06): see [motion.md](motion.md). Content fades through, never cross-fades: the old fades out completely before the new fades in (Alex), and never cuts. The card's box grows as one piece with its logo held as the anchor. Opening is calm (standard scheme); going back may be lively (expressive scheme) (Alex). The same move plays whichever way the person goes back. Single pieces never fly on their own: a lone logo moving while the rest fades read as disconnected, so the box always moves with it. Text is never stretched. Nothing re-animates on a return visit. Motion respects Reduce Motion.

## Reviewing a design

- Is the brand, not the site, the loudest thing on screen?
- Is every example and entry labelled with its source?
- Is every card one thing, and does anything boxed not need to be?
- What is the small detail here, and is it out of the way?
- Does it work in dark mode, on a phone and with Reduce Motion on?
