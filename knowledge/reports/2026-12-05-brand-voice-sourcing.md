---
kind: report
description: Whether any API or site already provides brands' tone of voice, checked on 2026-12-05, and the recommended way to add brands.
---

# Sourcing brand voice

## Summary

No open source of brand voice data fits. The one commercial API that returns a "voice" field, Brandfetch's Brand Context API, is paid, generates its descriptions, and does not state whether they can be republished. The recommendation is a curated pipeline: Alex names a brand, an agent researches it from the brand's own public material with the [add-brand](../../.agents/skills/add-brand/SKILL.md) skill, and Alex reviews the pull request. At one brand a day it costs nothing to run, every claim has a source, and the honesty rule (published guide or analysis) is easy to keep.

## Evidence

Checked on 2026-12-05:

| Source | What it offers | Fit |
|---|---|---|
| [Brandfetch Brand Context API](https://brandfetch.com/developers/brand-context-api.md) | Structured "voice, mission, positioning, audience" for a company, plus logos and colours in its Brand API | Paid: $129 a month for 2,500 fetches. Redistribution terms not stated on the page. Generated text without sources, which conflicts with our labelling rule |
| [Klaviyo brand voice API](https://developers.klaviyo.com/en/reference/get_brand_voice) | The voice a Klaviyo customer configured for its own account | Only the caller's own brand; not a directory |
| Apify "Brand Voice Analyzer" and similar scrapers | Run a model over a site's pages | Same as doing it ourselves, without the sources or the review |
| [Voice, Tone & Content Guides](https://webflow.com/made-in-webflow/website/Voice-Tone-and-Content-Guides) | A hand-made list of published voice guides | Useful as a list of brands with a `published` basis to add first |
| Brands' own published guides, such as [Mailchimp](https://styleguide.mailchimp.com/voice-and-tone/), [Monzo](https://monzo.com/tone-of-voice/), [Atlassian](https://atlassian.design/foundations/content/voice-tone) and [GOV.UK](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/) | The brand's own account of its voice | The best evidence; read and summarised for the seed brands |

For logos, [Simple Icons](https://simpleicons.org) ships monochrome SVG marks for many brands under CC0, bundled at build time, with no API key or network request. Brands it lacks get a serif monogram rather than an invented logo.

## Seed brands

Eight brands were added to start, chosen to spread across the dimensions: four with published guides (Mailchimp, Monzo, Atlassian, GOV.UK) and four from analysis of their own copy (Apple, Oatly, innocent, Aesop). Notion has a public voice guide, but its page needs JavaScript and could not be read on 2026-12-05.

## Recommendation

1. Add brands one at a time through the add-brand skill, opened as a pull request so Alex reviews each one.
2. Work through brands with published guides first, using the Webflow list.
3. If volume matters later, revisit Brandfetch only for logos and colours, not voice text.
