---
name: GitHub
domain: github.com
industry: "Developer software"
summary: "Clear but not cold: plain, brief product language for developers, with humour kept out of the interface."
basis: published
logo: github
color: "#181717"
dimensions: { humour: 1, formality: 3, respect: 1, energy: 1, language: 1 }
traits: [plainspoken, precise, helpful, inclusive]
do:
  - Be clear but not cold, conversational but free of jargon.
  - Write in plain English, in active voice and sentence case.
  - Cut unnecessary words, especially adjectives and adverbs.
  - Make error messages understandable by humans and say what to do next.
dont:
  - Don't use slang, emoji or culture-specific references.
  - Don't use exclamation marks for excitement; most actions aren't exciting.
  - Don't joke in errors, waiting states or failures, and don't over-apologise.
  - Don't write "click here" as a link or call to action.
tone:
  - situation: "Errors and failures"
    shift: "Calm and specific, with no humour and a single, clear next step."
  - situation: "Product interface"
    shift: "Brief and neutral; the interface gets out of the way."
  - situation: "Marketing and launches"
    shift: "A little warmer, but still plain and concrete."
examples:
  - { text: "Error messages should be understandable by humans.", kind: quoted, source: "https://primer.style/foundations/content" }
  - { text: "Write in plain English, don’t sound like a robot.", kind: quoted, source: "https://primer.style/foundations/content" }
  - { text: "Do not use exclamation marks to indicate excitement, most actions aren’t.", kind: quoted, source: "https://primer.style/foundations/content" }
  - { text: "We couldn't merge this pull request. Resolve the conflicts in 2 files, then try again.", kind: illustrative }
sources:
  - { title: "Primer: content guidelines", url: "https://primer.style/foundations/content" }
reviewed: 2026-12-05
---

GitHub's Primer design system publishes content guidelines with four voice principles: clear but not cold, conversational but not jargon-y, inclusive but not disingenuous, and helpful but not overly prescriptive. Most of the rules are about restraint: fewer words, no exclamation marks, no jokes where people are stuck.

Read it as the voice of a tool used all day by people who are busy. It is at its best in errors and empty states, where it says what happened and what to do without drama.
