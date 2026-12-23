---
title: "Designing bilingual static sites in Hugo"
date: 2026-12-04T09:30:00-05:00
description: "Structuring English and French content directories, i18n strings, and clean language switching in Hugo."
tags: ["hugo", "i18n", "web"]
---

Supporting both English and French cleanly should feel native rather than bolted on. Hugo makes multilingual publishing straightforward when you keep content directories symmetric.

## Mirror your content tree

Keeping `content/en/` and `content/fr/` in matching folder structures lets Hugo link translated pages automatically:

```text
content/
├── en/
│   ├── about/index.md
│   └── projects/nsx-core-cli.md
└── fr/
    ├── about/index.md
    └── projects/nsx-core-cli.md
```

When a visitor clicks the language switcher on a project or blog post, they land directly on the corresponding translation rather than getting bounced back to the homepage.

## Keep UI chrome in `i18n/`

Navigation labels, buttons, form placeholders, and dates belong in `i18n/en.toml` and `i18n/fr.toml` so templates stay clean and reusable across languages.
