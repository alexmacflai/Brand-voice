---
kind: doc
description: The tone-of-voice taxonomy of five dimensions and a closed list of traits, why it was chosen, and how to place a brand on it.
tags: [terminology]
---

# Taxonomy

Every brand is described in two layers: a position on five dimensions, and two to four traits from a closed list. The code is the source of truth for the list: [src/lib/taxonomy.ts](../../src/lib/taxonomy.ts).

## Dimensions

Each runs from 1 to 5; 3 is balanced.

| Dimension | 1 | 5 | Source |
|---|---|---|---|
| Humour | Serious | Funny | Nielsen Norman Group |
| Formality | Formal | Casual | Nielsen Norman Group |
| Respect | Respectful | Irreverent | Nielsen Norman Group |
| Energy | Matter-of-fact | Enthusiastic | Nielsen Norman Group |
| Language | Plain | Expressive | Ours |

The first four are Kate Moran's [four dimensions of tone of voice](https://www.nngroup.com/articles/tone-of-voice-dimensions/) at Nielsen Norman Group. She reduced a list of tone words to the four that are independent, have clear opposites and apply to any website, and tested that moving along them changes how users perceive a brand. Alex has worked with them as "the five dimensions"; this is the closest well-known framework.

The fifth, language, is ours. Without it GOV.UK and Aesop land close together (both serious, respectful, matter-of-fact), yet one writes "buy, not purchase" and the other "a neighbourly presence". It measures how crafted the words are, which is what a writer copying a voice most needs to know.

## Traits

Dimensions make brands comparable but sound alike at the extremes. Traits say what is distinctive: "warm", "dry", "rebellious". The list is closed so filters stay useful. Add a trait only when a brand needs one that no existing trait covers, and add it in `taxonomy.ts` with a one-line meaning.

## Basis

Each brand is `published` (it publishes voice guidelines, which we summarise and link) or `analysis` (it does not, and we describe its voice from its public copy). The site shows the basis on every card and page.

## Placing a brand

- Place from evidence: the brand's guide, or at least five pieces of its own copy across contexts.
- Place the brand's default voice, not its most extreme campaign; tone shifts go in "Tone by situation".
- Use 1 or 5 only when the brand is clearly at the end of the scale. NN/g notes that extremes rarely suit a business.
- Pick traits that would help someone tell this brand from its neighbours on the dimensions.
