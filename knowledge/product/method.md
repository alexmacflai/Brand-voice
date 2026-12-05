---
kind: instruction
description: How a brand's voice is researched, scored on each dimension, given traits and checked before it is published.
tags: [principles]
---

# Method

How every brand entry is made, so two entries written months apart are comparable.

## 1. Evidence

- **Published guide first.** Look for the brand's own voice guide: style guide, design system, content guide. If it exists and can be read, the basis is `published` and the guide is the primary evidence.
- **Otherwise, a sample of its own copy.** At least eight pieces from at least three contexts: home or campaign page, product or pricing page, help or error text, social or press. At least one must be help, error or onboarding text, because that is where tone shifts most. The basis is `analysis`.
- Keep the text of the sample in a file while you work, to measure it. Don't commit it.
- **Commentary counts least.** Articles about the brand can explain intent, such as an interview with its creative director, but never stand in for its own words.
- Record every page used under `sources`.

## 2. Scoring the dimensions

Score the default voice, the one on product and marketing pages, not the most extreme campaign. Score each dimension by what the evidence shows, using these anchors:

| Dimension | 1 | 3 | 5 |
|---|---|---|---|
| Serious ↔ Funny | No jokes anywhere | Occasional wit, mostly in light moments | Humour in most messages, including routine ones |
| Formal ↔ Casual | No contractions, institutional "we" or passive voice | Contractions, plain "you", but complete, careful sentences | Talks like a friend: fragments, slang, lowercase |
| Respectful ↔ Irreverent | Treats the category and reader with gravity | Gentle self-awareness | Mocks the category, its rivals or itself |
| Matter-of-fact ↔ Enthusiastic | States facts and steps | Some warmth or excitement in highlights | Excitement and superlatives throughout |
| Plain ↔ Expressive | Short common words chosen for clarity | Mostly plain, with a few vivid choices | Literary, sensory or unusual words chosen for effect |

- Use 2 or 4 when the brand sits between anchors.
- **Measure before scoring.** For `analysis`, run `npm run measure -- sample.txt` on the sample. Few contractions and a high "you" per "we" pull different ways on Formal ↔ Casual; long sentences, many long words and a high reading grade point away from Plain. Measures back up a score and show where a brand sits against its neighbours; the anchors decide it.
- **Score twice.** A second reader, or a fresh agent session that has not seen the first scores, scores the same evidence. Where the two differ by 2 or more, re-read the evidence and agree a score.
- Where a published guide states a position, such as "clarity over entertainment", the guide wins over our reading of its copy.
- Sanity-check against neighbours: if two brands score the same on all five, either they really are close or one is mis-scored.

## 3. Traits

Pick two to four traits from the closed list in [taxonomy.md](taxonomy.md): the ones that tell this brand apart from brands near it on the dimensions. A published guide's own traits map onto ours where they match, such as Notion's "colloquial" to `conversational`.

## 4. Rules, tone and examples

- Rules come from the guide where there is one, rephrased; for analysis, each rule is a pattern seen in at least two pieces of evidence.
- Between them, the rules cover vocabulary, sentence length, grammar (person, active or passive, contractions), punctuation and capitalisation, wherever the evidence shows a pattern. This keeps entries comparable.
- One `dont` names the tone the brand never takes, such as "Never sound smug".
- Tone by situation comes from the evidence, and one situation is help, errors or something going wrong, saying how far the voice moves on the scales.
- Quoted examples are copied exactly from a source page, under 15 words each, with the link. Lines we write are marked illustrative.

## 5. Review

Each new or changed brand goes through a pull request that lists its sources, its measures, both sets of scores and anything uncertain. Alex reviews and merges it. Entries carry a `reviewed` date and are refreshed when the brand's guide or copy changes noticeably. Entries written before measures and second scoring meet them when next refreshed.
