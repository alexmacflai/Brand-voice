---
kind: doc
description: The brand voice site's stack, file layout, invariants and data flow.
verified: 2026-12-05
---

# Architecture

## Stack

| Part | Choice | Why |
|---|---|---|
| Site | Astro 7, static output | Content-driven pages with no server; view transitions built in |
| Content | One Markdown file per brand in `brands/`, front-matter checked by a schema | Reviewable in pull requests; no database |
| Logos | `simple-icons` package, read at build time; otherwise a file in `public/logos/` | Simple Icons is CC0 and needs no network. Other brands' icons are fetched from their own sites by a workflow (`logos.yml`) and committed, so builds stay offline |
| Fonts | `@fontsource-variable/newsreader`, bundled | No third-party font requests |
| Interactivity | A small script on the browse page; no framework | Filtering a dozen to a few hundred cards needs nothing more |
| Tests | Node's built-in test runner on the TypeScript sources | No test dependency |

## Layout

| Content | Path |
|---|---|
| A brand | `brands/<slug>.md` |
| Brand schema | `src/content.config.ts` |
| Dimensions, traits and basis labels | `src/lib/taxonomy.ts` |
| Guideline builder | `src/lib/exports.ts` |
| Popular-trait rule | `src/lib/quick.ts` |
| Copy measures for scoring | `src/lib/measure.ts`, run by `scripts/measure-copy.ts` |
| Scale illustrations | `src/components/ScaleArt.astro` |
| Browse page | `src/pages/index.astro` |
| Brand page and its downloads | `src/pages/brands/[slug].astro`, `src/pages/brands/[slug]/guidelines.md.ts` |
| Taxonomy page | `src/pages/about.astro` |
| Design tokens | `src/styles/global.css` |

## Invariants

- **Schema guards honesty.** A brand cannot build without a `basis`, at least one source and examples marked `quoted` or `illustrative`. Keep these required.
- **Traits are a closed list.** The schema accepts only ids from `taxonomy.ts`.
- **Filters apply before the page shows.** The browse script runs on `astro:after-swap`, not only `astro:page-load`, so returning to a filtered list never flashes the full list.
- **Exports are pure.** `exports.ts` takes plain data and returns text, so it is tested without building the site.

## Data flow

At build time Astro loads `brands/*.md`, validates each against the schema, and renders the browse page, a page per brand and a Markdown guideline per brand. Filter state lives in the browse page's URL query, so a filtered view can be shared.
