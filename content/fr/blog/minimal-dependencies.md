---
title: "Pourquoi nous développons avec un minimum de dépendances"
date: 2026-12-18T10:00:00-05:00
description: "Comment un graphe de dépendances sobre accélère les compilations, simplifie le débogage et produit des logiciels durables."
tags: ["architecture", "engineering", "web"]
---

Chaque dépendance ajoutée à un projet constitue un engagement à long terme. Elle apporte un confort immédiat, mais aussi des changements cassants, des correctifs de sécurité et une charge cognitive au fil du temps.

Chez **NSXSOFT**, nous privilégions des primitives simples et bien maîtrisées plutôt que des frameworks tentaculaires dès que le contexte le permet.

## Trois principes pratiques

1. **Miser d'abord sur la plateforme** : le CSS moderne, les API standards du navigateur et les outils natifs du langage répondent déjà à 90 % des besoins courants.
2. **Garder la chaîne de build transparente** : si l'on peut cloner un dépôt et le compiler en quelques secondes avec une seule commande, la maintenance reste simple.
3. **Mesurer la complexité, pas seulement les fonctionnalités** : le code que l'on n'a pas besoin d'écrire n'a ni bogues ni coût d'exécution.

## Exemple : pipeline d'actifs sans bundler

Avec Hugo Pipes, la minification et le calcul d'empreinte d'intégrité tiennent en deux lignes de gabarit :

```html
{{- $css := resources.Get "css/main.css" | minify | fingerprint -}}
<link rel="stylesheet" href="{{ $css.RelPermalink }}" integrity="{{ $css.Data.Integrity }}">
```

Aucun dossier `node_modules`, aucune dérive de configuration et des builds exécutés en quelques millisecondes.
