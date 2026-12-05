---
kind: doc
description: How to set up, build, test and run the project, the shared resources agents use, and known setup problems.
tags: [testing]
---

# Setup

How to set up, build, test and run this project, and the problems already solved.

## Setting up

Needs Node.js 22 or later (the tests run TypeScript directly, which Node supports from 22.18) and Python 3.9 or later for the conventions checker.

```bash
npm install
npm run build   # ends with "Complete!" when the environment works
```

## Commands

| Task | Command |
|---|---|
| Run locally, with live reload | `npm run dev` (http://localhost:4321) |
| Type-check pages and content | `npm run check` |
| Test the download builders and copy measures | `npm test` |
| Measure a sample of a brand's copy | `npm run measure -- sample.txt` |
| Build the static site into `dist/` | `npm run build` |
| Serve the built site | `npm run preview` |
| Check conventions | `python3 knowledge/tools/adf.py check` |
| Build for a sub-path, such as GitHub Pages | `BASE_PATH=/Brand-voice SITE_URL=https://alexmacflai.github.io npm run build` |

## Shared resources

There is no database or account. The dev server uses port 4321; an agent working alongside another uses `npm run dev -- --port 4322` or the next free port.

## Known problems

| Symptom | Cause | Fix | Verified |
|---|---|---|---|
| Build fails with "Nested mappings are not allowed" or "Expected type string, received object" for a brand | A YAML value in the brand's front-matter contains `: ` | Wrap the value in double quotes | 2026-12-05 |
