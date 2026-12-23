---
title: "Pulseboard"
weight: 20
year: "2026"
status: "Production"
featured: true
description: "Tableau de bord minimaliste de surveillance de disponibilité et de télémétrie légère conçu pour les serveurs Linux auto-hébergés."
stack: ["TypeScript", "Go", "SQLite", "WebSockets"]
tags: ["Web", "Infrastructure", "Monitoring"]
repo: "https://github.com/nsxsoft"
---

## Présentation

**Pulseboard** offre une visibilité claire sur la disponibilité des services, les latences et l'évolution des ressources serveur, sans la lourdeur opérationnelle des piles d'observabilité classiques.

## Points forts

- **Simplicité mono-nœud** : stockage des métriques dans SQLite en mode WAL avec purge automatique.
- **Flux temps réel** : diffusion des changements d'état via WebSockets avec mise à jour immédiate de l'interface.
- **Hiérarchie visuelle sereine** : met en évidence les anomalies tout en gardant les systèmes sains discrets.
