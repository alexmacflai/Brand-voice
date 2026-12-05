---
name: add-brand
description: Research a brand's tone of voice and add it to the library.
---

# Add a brand

Researches a named brand from its own public material and adds it as one file in `brands/`, labelled as a published guide or our analysis.

## When to use

- Alex, or someone else, names a brand to add or asks for one to be refreshed.
- Not for: changing the dimensions or traits; edit [taxonomy.md](../../../knowledge/product/taxonomy.md) and `src/lib/taxonomy.ts`.

## Read first

- [method.md](../../../knowledge/product/method.md): evidence, scoring anchors, traits and review.
- [taxonomy.md](../../../knowledge/product/taxonomy.md) for the dimensions and the list of traits.
- An existing brand with the same basis, such as `brands/monzo.md` (published) or `brands/oatly.md` (analysis).

## Steps

1. Search for the brand's own voice or tone guidelines: style guide, design system, content guide. If one exists and can be read, the basis is `published`; otherwise `analysis`.
2. Gather evidence: the guide, or at least eight pieces of the brand's own copy from three or more places (home page, product page, help, social, packaging), with at least one piece of help, error or onboarding text. Write down each source URL, and paste the copy's text into a scratch file outside the repository.
3. For `analysis`, run `npm run measure -- <scratch file>` and keep the output for the pull request.
4. Score each dimension with the anchors in method.md, using the measures as a check, and choose two to four traits.
5. Get a second score: start a fresh agent session, or ask a person, with only the evidence and method.md, not your scores. Where the two differ by 2 or more on a scale, re-read the evidence and agree a score.
6. Write `brands/<slug>.md`, copying the fields of the example file: summary, rules, tone by situation, examples and sources, then two short paragraphs on the voice.
   - Rules cover vocabulary, sentence length, grammar, punctuation and capitalisation where the evidence shows a pattern, and one `dont` names the tone the brand never takes.
   - One tone situation is help, errors or something going wrong.
   - Quote only lines read on a source page, each under 15 words, with `kind: quoted` and its `source`.
   - Mark any line you write yourself `kind: illustrative`.
   - For `analysis`, say in the body that the brand publishes no guide.
7. Set `logo` to the brand's Simple Icons slug if it has one (`node -e "console.log(require('simple-icons').siSLUG?.slug)"` with the slug capitalised as Simple Icons names its exports), and `color` to the brand's main colour.
8. Run `npm run check`, `npm test` and `npm run build`, and open the brand's page with `npm run preview`.
9. Open a pull request titled "Add <brand>", listing the sources, the measures, both sets of scores and anything uncertain.

## Done when

- The build passes and the brand appears on the browse page and its own page.
- Every quoted example is on its source page, and nothing presents our text as the brand's.
- Alex has reviewed the pull request.
