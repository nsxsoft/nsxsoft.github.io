---
title: "NSX Core CLI"
weight: 10
year: "2026"
status: "Active"
featured: true
description: "A fast, single-binary command-line toolkit for automating project scaffolding, release checks, and local container workflows."
stack: ["Go", "Linux", "CLI", "Docker"]
tags: ["CLI", "DevTools", "Go"]
repo: "https://github.com/nsxsoft"
---

## Overview

**NSX Core CLI** eliminates repetitive setup across repositories by wrapping environment checks, build verification, and release tagging into a single zero-dependency executable.

## Key Capabilities

- **Deterministic environments**: Verifies local toolchains and configuration schemas before running pipelines.
- **Fast execution**: Starts in under 15 ms with structured JSON or human-readable terminal output.
- **Composable commands**: Designed to integrate cleanly with `make`, GitHub Actions, and local shell scripts.

## Example Usage

```bash
nsx check --strict
nsx release --dry-run
```

## Architecture Notes

Built in Go with a strict internal package boundary so command flags, business logic, and output renderers remain independently testable.
