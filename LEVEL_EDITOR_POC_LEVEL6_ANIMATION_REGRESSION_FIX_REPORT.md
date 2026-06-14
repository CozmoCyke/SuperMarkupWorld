# LEVEL_EDITOR_POC_LEVEL6_ANIMATION_REGRESSION_FIX_REPORT

## 1. Résumé

La régression de rendu sur le vrai `levels/level6.html` a été corrigée dans la POC Level Editor isolée.

Le sample POC simple continuait déjà à fonctionner, et le vrai `level6` bénéficie maintenant du même traitement de visibilité pour les plateformes mobiles `p.platform`.

## 2. Cause la plus probable

Le sample simple utilisait surtout des composants avec des règles locales très explicites, notamment des IDs dédiés et des z-index positifs.

Le vrai `level6.html` contient en revanche des éléments :

- `<p class="platform obstacle move-up-down">`
- `<p class="platform obstacle move-up-down-alt">`

Ces éléments n’ont pas de largeur/hauteur inline dans le HTML réel, et la Preview POC devait leur fournir un fallback assez fort pour rester visibles au-dessus du fond de la scène.

## 3. Correction appliquée

La génération CSS de la POC a été renforcée dans `tools/level-editor-poc/convert_editable_level_to_html.js` pour que les composants suivants restent visibles dans la Preview :

- `.platform`
- `.platform-no-bottom`
- `.move-up-down`
- `.move-up-down-alt`
- `.move-left-right`

Les fallbacks locaux pour les plateformes ont maintenant :

- `display: block`
- `position: absolute`
- `margin: 0`
- `min-width` et `min-height`
- `z-index: 3`

Les règles d’animation déjà validées restent réutilisées localement :

- `@keyframes upAndDown`
- `@keyframes upAndDownAlt`
- `@keyframes leftAndRight`

## 4. Validation réalisée

Validation navigateur locale sur la Preview isolée :

- `Sample POC` : plateformes animées toujours visibles et correctes ;
- `Real level sample` basé sur `levels/level6.html` :
  - `#goal` visible ;
  - murs visibles ;
  - hints visibles ;
  - grand obstacle vertical visible ;
  - `<p class="platform obstacle move-up-down">` visible et animé ;
  - `<p class="platform obstacle move-up-down-alt">` visible et animé ;
  - onglets `Preview`, `JSON`, `HTML`, `CSS`, `Levels HTML` fonctionnels ;
  - bouton `Copier` fonctionnel.

## 5. Fichiers concernés

Mis à jour dans cette correction :

- [tools/level-editor-poc/convert_editable_level_to_html.js](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/convert_editable_level_to_html.js)
- [tools/level-editor-poc/output/sample_level.css](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level.css)
- [tools/level-editor-poc/output/sample_level.html](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level.html)
- [tools/level-editor-poc/output/sample_level_levels.html](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level_levels.html)
- [tools/level-editor-poc/output/real_level_sample.css](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/real_level_sample.css)
- [tools/level-editor-poc/output/real_level_sample.html](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/real_level_sample.html)
- [tools/level-editor-poc/output/real_level_sample_levels.html](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/real_level_sample_levels.html)

## 6. Limites restantes

La Preview reste une preview isolée, donc :

- elle ne charge pas le moteur principal ;
- elle ne remplace pas le runtime de jeu ;
- elle ne reproduit pas encore toutes les subtilités du rendu réel ;
- elle repose sur des fallbacks locaux pour garantir la lisibilité pédagogique.

## 7. État Git final

Le worktree global reste sale avec des changements préexistants hors de cette correction.

Cette correction reste confinée à la POC Level Editor dans `tools/level-editor-poc/` et à ce rapport.
