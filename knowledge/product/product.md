---
kind: doc
description: What the brand voice site is, who it is for, what it does and does not do, and the principles that settle product decisions.
tags: [principles]
---

# Product

## Overview

Brand voice is a website that collects how brands sound. People browse brands by logo, filter them by tone of voice, open one to read how it writes, and download its guidelines as Markdown, so they can give their own product, or an AI writer, a similar voice. Alex started it on 2026-12-05.

## Problem

People who like how a brand writes have to piece its voice together from scattered style guides, articles and their own reading of its copy, and there is no common way to compare two voices. Turning a voice into something an AI writer can follow takes more work again.

## Audience

Designers, writers, founders and product teams choosing or shaping a voice, and anyone who wants an AI tool to write in a particular register. Not for brands' own teams managing their official guidelines.

## Scope

- Browse brands, identified by their logo.
- Filter by trait, by position on each dimension, and by whether the entry comes from a published guide or our analysis.
- A page per brand: summary, dimensions, traits, rules, tone by situation, examples and sources.
- A Markdown guideline per brand, to download or copy. Alex decided on 2026-12-05 against a Claude skill per brand.
- Brands are added by hand, one at a time, with the [add-brand](../../.agents/skills/add-brand/SKILL.md) skill; see the [sourcing report](../reports/2026-12-05-brand-voice-sourcing.md) for why.

Not in scope: accounts, user-submitted brands, scraping, and generating a voice for a brand automatically on request.

## Principles

- **Honest about the source.** Say what is the brand's own and what is ours. A published guide is summarised and linked; anything else is labelled analysis. Example lines are marked quoted or illustrative.
- **Comparable before complete.** Every brand is described with the same [taxonomy](taxonomy.md), even when that loses nuance; the nuance goes in the brand's text.
- **Useful to take away.** Every entry must be good enough to write with: rules that can be followed and examples that show them.
- **Quiet site, loud brands.** The site stays monochrome so the brands' colour and voice stand out.
