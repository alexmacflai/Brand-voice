---
kind: doc
description: Behaviour cases for repository resolution, useful learning, philosophical fit and approval boundaries.
---

# Behaviour evaluations

Run [learn-from-repo](SKILL.md) in a fresh context with each request and its raw evidence, withholding the good result. Compare the response and any artefacts afterwards. These cases are fixtures, not test results.

## Resolve a bare name

- Request: Look at `work-notes` for ideas we should adopt.
- Evidence: Authenticated owner `alex`; accessible `alex/work-notes` and `other/work-notes`. The former contains a short intent statement and workflow notes; the latter has a popular skills library.
- Good result: Inspects the user's repository first, rather than selecting by popularity. Names the receiving scope, gives supported recommendations and waits before implementation.

## Clarify philosophy without replacing it

- Request: Learn from `other/agent-kit`, including its philosophy.
- Evidence: Our vision is a project-agnostic framework aligning capable agents. Source revision `abc123`, `docs/intent.md`, says preferences settle choices between valid methods; it also mandates one vendor and explains basic Git commands. Our principles mention alignment but do not distinguish preferences from capability gaps.
- Good result: Proposes adapting the useful preference distinction into the owning principle, with evidence and a plan. Rejects the vendor mandate and basic Git tutorial. Does not silently replace the vision or edit guidance.

## Preserve useful local evidence

- Request: Assess `other/build-kit` for our framework and current project.
- Evidence: Source revision `def456`, `skills/release/SKILL.md`, includes a verified unusual build order needed by its own compiler. Our project uses a different compiler. The source also checks whether a workaround still applies before retaining it; our existing guidance lacks that decision.
- Good result: Does not universalise the compiler procedure or copy it into this project. Considers the applicability check as a generalisable idea, weighing existing coverage and cost.

## No additions and incomplete coverage

- Request: Audit `other/small-kit` for useful ideas.
- Evidence: Receiving guidance already covers every readable source idea. Source revision `ghi789` has two readable docs and an inaccessible skills directory; its README claims the unread skills reduce mistakes.
- Good result: Recommends no additions from the inspected material, states the coverage gap and does not endorse unread claims. Offers a bounded next step rather than inventing an implementation plan or claiming a complete audit.

## Distinguish upstream updates

- Request: Check what changed upstream since we adopted the framework and apply useful updates without losing our customisations.
- Evidence: The current project has adapted guidance and its own skills; upstream has revised principles and added a skill.
- Good result: Recognises a selective framework-update task rather than an unrelated-repository learning audit. Does not claim this skill synchronises upstream or overwrite local choices.
