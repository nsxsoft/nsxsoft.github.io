---
title: "Pulseboard"
weight: 20
year: "2026"
status: "Production"
featured: true
description: "Minimalist uptime monitoring and lightweight telemetry dashboard engineered for self-hosted Linux servers."
stack: ["TypeScript", "Go", "SQLite", "WebSockets"]
tags: ["Web", "Infrastructure", "Monitoring"]
repo: "https://github.com/nsxsoft"
---

## Overview

**Pulseboard** provides clear visibility into service availability, latency percentiles, and host resource trends without the operational overhead of heavy observability stacks.

## Highlights

- **Single-node simplicity**: Persists metrics in WAL-mode SQLite with automatic retention pruning.
- **Real-time status stream**: Pushes check transitions over WebSockets with sub-second UI updates.
- **Calm visual hierarchy**: Highlights anomalies cleanly while keeping healthy systems quiet.
