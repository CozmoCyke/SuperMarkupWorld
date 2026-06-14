# LEVEL_EDITOR_POC_PREVIEW_LEVELS_HTML_SYNC_FIX_REPORT

## 1. Résumé

La divergence entre l’onglet `Preview` et l’onglet `Levels HTML` a été corrigée dans la POC Level Editor.

Résultat :

- `Preview`, `HTML`, `CSS` et `Levels HTML` sont désormais générés à partir du même modèle source
- les composants réels du sample sont cohérents entre les vues
- les anciens labels `hazard` / `hazard-part` ne sont plus utilisés comme types runtime dans la sortie riche

## 2. Cause identifiée

L’investigation a montré deux points :

- le modèle source portait encore des noms sémantiques `hazard` / `hazard-part`
- la preview pouvait en plus relire une ancienne sortie à cause du cache navigateur

Le problème n’était pas un manque de composants dans le niveau runtime simplifié, mais une incohérence de source et de rafraîchissement entre les vues.

## 3. Vérifications effectuées

Fichiers comparés :

- `tools/level-editor-poc/editable_level_sample.json`
- `tools/level-editor-poc/output/sample_level.html`
- `tools/level-editor-poc/output/sample_level.css`
- `tools/level-editor-poc/output/sample_level_levels.html`
- `tools/level-editor-poc/preview.html`

Chaînes recherchées :

- `hazard`
- `hazard-part`

Résultat :

- aucun `#hazard` ni `#hazard-part` n’est présent dans le DOM généré
- les ids visibles restent les ids réels du sample, par exemple :
  - `#levelplatform-left`
  - `#wall-left`
  - `#floating-platform`
  - `#water-hazard`
  - `#lava-pillar-left`
  - `#lava-pillar-right`
  - `#goal`
  - `#friend`
  - `#guy`
  - `#hint-1`

## 4. Correction appliquée

### Modèle source

Le fichier `editable_level_sample.json` a été mis à jour :

- `water-hazard` est maintenant typé `water`
- les deux piliers sont typés `lava-pillar`
- les attributs runtime suivent cette même nomenclature

### Preview

La preview isolée a été ajustée pour éviter les anciennes réponses du cache :

- ajout d’un cache-bust local dans `preview.html`
- les vues `Preview`, `JSON`, `HTML`, `CSS` et `Levels HTML` chargent toutes les sorties fraîchement générées

## 5. Fichiers modifiés

Modifiés dans la POC :

- `tools/level-editor-poc/editable_level_sample.json`
- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/preview.html`
- `tools/level-editor-poc/output/sample_level.html`
- `tools/level-editor-poc/output/sample_level.css`
- `tools/level-editor-poc/output/sample_level_levels.html`

## 6. Validation

Commande relancée :

```powershell
node .\tools\level-editor-poc\convert_editable_level_to_html.js
```

Validation locale sous navigateur :

- `Preview` fonctionne
- `JSON` fonctionne
- `HTML` fonctionne
- `CSS` fonctionne
- `Levels HTML` fonctionne
- le bouton `Copier` fonctionne encore
- le preview affiche les vrais composants attendus, sans `#hazard` / `#hazard-part`

## 7. Limites restantes

La correction reste strictement isolée à la POC.

Elle ne modifie pas :

- `game.html`
- `js/input.js`
- `js/engine.js`
- `css/main.css`
- les vrais fichiers `levels/*.html`

## 8. État Git final

Cette étape ajoute/modifie uniquement des fichiers de la POC et le présent rapport.

Le worktree global du projet reste non propre à cause de changements préexistants hors périmètre de cette correction.

