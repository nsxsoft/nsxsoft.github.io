---
title: "NSX Core CLI"
weight: 10
year: "2026"
status: "Actif"
featured: true
description: "Un outil en ligne de commande rapide en binaire unique pour automatiser l'initialisation de projets, les validations et les flux Docker locaux."
stack: ["Go", "Linux", "CLI", "Docker"]
tags: ["CLI", "DevTools", "Go"]
repo: "https://github.com/nsxsoft"
---

## Présentation

**NSX Core CLI** élimine les tâches répétitives entre dépôts en regroupant la vérification d'environnement, la validation de build et la préparation des versions dans un exécutable sans dépendance.

## Points clés

- **Environnements déterministes** : vérifie les outils locaux et les schémas de configuration avant de lancer les pipelines.
- **Exécution instantanée** : démarrage sous 15 ms avec sortie terminal lisible ou JSON structuré.
- **Commandes composables** : pensé pour s'intégrer naturellement avec `make`, GitHub Actions et vos scripts shell.

## Exemple d'utilisation

```bash
nsx check --strict
nsx release --dry-run
```

## Notes d'architecture

Développé en Go avec une séparation stricte entre les options CLI, la logique métier et les moteurs d'affichage pour faciliter les tests unitaires.
