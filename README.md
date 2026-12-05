# Brand voice

A library of how brands sound. Browse brands by logo, filter them by tone of voice, read how each one writes, and download its voice as a Markdown guideline or a Claude skill.

## Layout

| Folder | What it holds |
|---|---|
| `brands/` | One Markdown file per brand: its position on each dimension, traits, rules, examples and sources |
| `src/` | The Astro site: pages, components, the taxonomy and the download builders |
| `tests/` | Tests for the download builders |
| [knowledge/](knowledge/README.md) | Instructions, docs and reports for people and agents |
| [.agents/skills/](.agents/skills/README.md) | Procedures agents follow for recurring tasks, such as adding a brand |

## Running it

Needs Node.js 22 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:4321. Other commands are in [knowledge/setup.md](knowledge/setup.md).

## Checks

Before pushing, run the site's checks and the conventions checker, and fix every error:

```bash
npm run check && npm test && npm run build
python3 knowledge/tools/adf.py check
```

To have every commit checked, install the pre-commit hook described in [knowledge/tools/README.md](knowledge/tools/README.md).

## For agents

This project follows the Agent Development Framework. Agents start at [AGENTS.md](AGENTS.md); the conventions are in [knowledge/meta/](knowledge/meta/README.md), and everything the project knows about itself is in [knowledge/](knowledge/README.md).

Brand names and logos belong to their owners; the site is not affiliated with any brand it lists. Logos come from [Simple Icons](https://simpleicons.org) (CC0).
