---
title: "Concevoir un site statique bilingue avec Hugo"
date: 2026-12-04T09:30:00-05:00
description: "Organiser les répertoires anglais et français, les chaînes i18n et le changement de langue fluide dans Hugo."
tags: ["hugo", "i18n", "web"]
---

Prendre en charge le français et l'anglais devrait sembler naturel plutôt qu'ajouté après coup. Hugo rend la publication multilingue très propre lorsque les répertoires de contenu restent symétriques.

## Miroiter l'arborescence de contenu

Conserver la même structure sous `content/en/` et `content/fr/` permet à Hugo d'associer automatiquement chaque page à sa traduction :

```text
content/
├── en/
│   ├── about/index.md
│   └── projects/nsx-core-cli.md
└── fr/
    ├── about/index.md
    └── projects/nsx-core-cli.md
```

Lorsqu'un visiteur clique sur le sélecteur de langue depuis un projet ou un article, il arrive directement sur la page traduite correspondante au lieu d'être renvoyé à l'accueil.

## Centraliser l'interface dans `i18n/`

Les libellés de navigation, boutons et champs de formulaire vivent dans `i18n/en.toml` et `i18n/fr.toml` afin de garder des gabarits propres et réutilisables.
