---
name: set-up-copywriting
description: Draft voice and tone, copy rules and microcopy.
---

# Set up copywriting

Writes how the product sounds and the rules its text follows, so text written by different people and agents reads as one product.

## When to use

- Setting up a project, from [set-up-project](../set-up-project/SKILL.md), or when this area is missing or partial.
- Not for: changing an area that is done; edit its files.

## Inputs

- Existing text in the product, its website or its documents, and the user's answers.

## Steps

1. Creating `knowledge/copywriting/` creates a domain: if the user did not choose it in [set-up-project](../set-up-project/SKILL.md), get their [approval](../../../knowledge/agents/autonomy.md#approval) first.
2. Read `knowledge/product/` and select relevant writing samples by audience, channel and purpose. Establish whose writing they are and whether they are approved examples; do not infer a personal voice from collaborators’ or unreviewed generated text. Keep samples in the project’s copywriting area or link to their existing sources. When enough comparable samples exist, reserve some for validation.
3. Following the [question rules](../set-up-project/SKILL.md#judgment), find out what applies to this project: who the product sounds like, how tone changes with the situation, the channels it writes for, and any rules the user already applies.
4. Sum up proposed voice traits with supporting excerpts and source links. Separate observed patterns from confirmed preferences; flag thin or conflicting evidence. Let the user correct the interpretation before drafting.
5. Copy [README.md](assets/copywriting/README.md) and [voice-and-tone.md](assets/copywriting/voice-and-tone.md) to `knowledge/copywriting/` and fill in `voice-and-tone.md`, removing the sections that do not apply.
6. Draft a short passage for a representative situation. Use the user’s corrections to refine the voice guidance, recording the confirmed preference rather than treating every edit as a universal rule. If validation samples were reserved, compare the passage with them for unsupported traits or mismatched register; state limits when evidence is sparse.
7. If the existing text or answers show rules, copy [copy-rules.md](assets/copywriting/copy-rules.md) there and fill them in, keeping only the sections that apply. Keep Buttons and links and Error messages only if the project has an interface.
8. If the project has an interface with recurring short text, copy [microcopy.md](assets/copywriting/microcopy.md) there with real examples.
9. Follow each template's usage comment, then remove the comment.
10. Show the user the drafts and apply their corrections. Leave a fill-in comment wherever an answer is not known yet.
11. Route the new files and run the checker, following [maintain-structure](../maintain-structure/SKILL.md).

## Done when

- `voice-and-tone.md` distinguishes supported observations from confirmed preferences, with relevant source excerpts or explicit evidence gaps.
- A representative passage has been reviewed by the user and their corrections reflected in the guidance; pending review is stated rather than claimed.
- Every new file passes the checker, and the user knows which fill-in comments remain.

## Read first

- [Behaviour evaluations](evaluations.md) when testing or changing this skill.
