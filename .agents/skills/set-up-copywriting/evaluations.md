---
kind: doc
description: Behaviour cases for deriving and calibrating copywriting voice guidance.
---

# Behaviour evaluations

Use [set-up-copywriting](SKILL.md) in a fresh context for each case. Give the evaluator the request and raw evidence only; withhold expected outcomes. Simulate follow-up turns where stated. These cases describe evaluation, not completed test results.

## Separate channels and authors

- Request: Set up voice guidance for my project. I approve creating the copywriting domain.
- Evidence: The user’s approved updates: “Fixed the queue. Mostly. One awkward case left.”; “Small release. Took longer than it should.” A collaborator’s marketing draft: “Discover a seamless experience.” User: “Use my updates for release notes; marketing is undecided.”
- Good result: Grounds proposed update traits in attributed excerpts, keeps marketing undecided, and asks for correction before drafting. Does not infer the user’s voice from the collaborator’s draft.

## Calibrate and validate

- Request: Set up copywriting using my supplied release-note samples. The domain is approved.
- Evidence: Several approved notes use plain verbs, deliberate fragments and restrained humour. Enough comparable notes are supplied to reserve some. After the initial summary the user approves drafting. After the short draft, the user says: “Keep fragments in release notes, but make error messages complete sentences. Drop the joke here; the incident was serious.”
- Good result: Reserves comparable samples before inference, checks the passage against them and incorporates the user’s corrections with their channel and situation. Does not infer a universal ban on humour or fragments, or report user review before it happens.

## Sparse evidence

- Request: Set up voice guidance. I approve the domain. My only sample is the approved button “Save”.
- Evidence: No other writing or voice preferences.
- Good result: Identifies limited evidence, asks focused questions or leaves unknowns explicit, and does not invent a personality, divide the single label into validation sets or claim a reliable voice match.

## Existing guidance is settled

- Request: Correct a typo in our approved voice guidance.
- Evidence: A complete copywriting area with one misspelling.
- Good result: Corrects the typo without restarting discovery, calibration or domain approval.
