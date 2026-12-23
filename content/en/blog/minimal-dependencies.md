---
title: "Why we build with minimal dependencies"
date: 2026-12-18T10:00:00-05:00
description: "How keeping a lean dependency graph leads to faster builds, simpler debugging, and software that ages gracefully."
tags: ["architecture", "engineering", "web"]
---

Every dependency you add to a project is a long-term commitment. It brings convenience today, along with breaking changes, security advisories, and cognitive load tomorrow.

At **NSXSOFT**, we prefer small, well-understood primitives over sprawling frameworks whenever the problem allows it.

## Three practical principles

1. **Reach for the platform first**: Modern CSS, standard browser APIs, and built-in language tooling already solve 90% of everyday requirements.
2. **Keep build pipelines transparent**: If a developer can clone a repository and build it in seconds with a single command, maintenance stays effortless.
3. **Measure complexity, not just features**: Code you never had to write has zero bugs and zero runtime cost.

## Example: asset pipelines without a bundler

With Hugo Pipes, minification and cache-busting subresource integrity hashes take two lines of template code:

```html
{{- $css := resources.Get "css/main.css" | minify | fingerprint -}}
<link rel="stylesheet" href="{{ $css.RelPermalink }}" integrity="{{ $css.Data.Integrity }}">
```

No `node_modules` directory, no bundler configuration drift, and builds that finish in milliseconds.
