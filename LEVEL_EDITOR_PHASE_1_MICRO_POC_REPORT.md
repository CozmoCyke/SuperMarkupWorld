# Level Editor Phase 1 Micro POC Report

Cette micro-POC valide un point unique:

**un JSON de niveau éditable minimal peut être converti en HTML/CSS lisible, sans toucher au moteur du jeu.**

## Fichiers créés

- [tools/level-editor-poc/editable_level_sample.json](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/editable_level_sample.json)
- [tools/level-editor-poc/convert_editable_level_to_html.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/convert_editable_level_to_html.js)
- [tools/level-editor-poc/output/sample_level.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level.html)
- [tools/level-editor-poc/output/sample_level.css](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level.css)

## Comment lancer le convertisseur

Depuis la racine du projet:

```powershell
node .\tools\level-editor-poc\convert_editable_level_to_html.js
```

Le script lit:
- `tools/level-editor-poc/editable_level_sample.json`

Et génère:
- `tools/level-editor-poc/output/sample_level.html`
- `tools/level-editor-poc/output/sample_level.css`

## Exemple de sortie générée

Le HTML généré contient:
- une scène racine `.level-stage`;
- une plateforme `#platform_main`;
- une porte `#door_main`;
- un personnage `#player_character`;
- un PNJ `#guide_npc`;
- une section de dialogues;
- une section d’objectifs.

Le CSS généré contient:
- `position: absolute`;
- `left`;
- `bottom`;
- `width`;
- `height`;
- `z-index`;
- des classes réutilisables comme `.level-stage`, `.level-component`, `.editable`, `.platform`, `.door`, `.character`, `.npc`.

## Ce qui est validé

- Le modèle JSON Phase 1 peut représenter un niveau simple.
- Le convertisseur peut produire du HTML lisible par un humain.
- Le convertisseur peut produire du vrai CSS séparé.
- Les composants sont décrits avec `id`, `type`, `tag`, `classes`, `attributes`, `textContent`, `css`, `pedagogicalHints` et `runtimeRole`.
- Les dialogues et objectifs sont présents dans le modèle.
- Le résultat est autonome et inspectable sans brancher quoi que ce soit au runtime.

## Ce qui n’est pas encore validé

- L’intégration avec `game.js`.
- L’intégration avec `input.js`.
- Le chargement dans `game.html`.
- La validation pédagogique réelle dans le moteur.
- La conversion inverse HTML/CSS -> JSON.
- La palette de composants de l’éditeur.
- Le backpack élargi dans l’interface.
- La sécurité runtime du mode élève.

## Pourquoi cette POC reste sûre

Cette POC est sûre car elle est isolée:
- elle vit dans `tools/level-editor-poc/`;
- elle ne modifie aucun fichier runtime du jeu;
- elle ne branche rien au système des niveaux;
- elle ne remplace pas les imports HTML existants;
- elle ne change ni la progression, ni les collisions, ni les dialogues en jeu.

Le seul effet produit est un artefact de démonstration HTML/CSS généré à partir d’un JSON.

## Lecture rapide de la preuve

La POC démontre que le modèle peut déjà soutenir:
- un composant plateforme;
- une porte;
- un personnage;
- un PNJ;
- un dialogue d’introduction;
- un objectif simple;
- des règles CSS réelles.

Autrement dit, elle valide la base de la Phase 1 sans encore toucher à l’éditeur ni au moteur.
