# LEVEL_EDITOR_POC_PREVIEW_ANIMATED_COMPONENTS_FIX_REPORT

## 1. Résumé

L’onglet `Preview` de la POC Level Editor a été corrigé pour afficher correctement les composants mobiles du sample et reproduire localement les animations CSS réelles quand elles existent.

Composants concernés :

- `#floating-platform`
- `#mid-platform`

Animations concernées :

- `move-left-right`
- `move-up-down`

## 2. Investigation

Fichiers inspectés :

- `css/main.css`
- `css/hazards.css`
- `css/animations.css`
- `tools/level-editor-poc/editable_level_sample.json`
- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/output/sample_level.css`
- `tools/level-editor-poc/output/sample_level.html`
- `tools/level-editor-poc/output/sample_level_levels.html`
- `tools/level-editor-poc/preview.html`

Constats :

- les classes `move-left-right` et `move-up-down` existent dans `css/animations.css`
- les `@keyframes` associés existent aussi dans `css/animations.css`
- `css/main.css` ne fournit pas ces keyframes
- `water` et `deathfield` n’ont pas d’animation CSS équivalente à reproduire simplement dans la POC ; l’effet visuel réel repose surtout sur les assets/gifs et sur le positionnement
- `lava-pillar-left` et `lava-pillar-right` sont surtout des composants visuels statiques dans le runtime réel

## 3. Cause identifiée

Le rendu POC avait deux problèmes :

- `#floating-platform` et `#mid-platform` étaient bien présents mais trop discrets ou mal empilés
- les keyframes `upAndDown`, `upAndDownAlt` et `leftAndRight` n’étaient pas recopiés dans la CSS générée de la POC, donc le mouvement ne pouvait pas être reproduit localement

## 4. Correction appliquée

La correction a été faite uniquement dans la POC :

- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/preview.html`

La CSS générée inclut maintenant :

- un fallback visuel local pour `#floating-platform`
- un fallback visuel local pour `#mid-platform`
- les keyframes locaux copiés depuis `css/animations.css`

Ces ajouts restent des fallbacks de preview, pas une modification du runtime principal.

## 5. Résultat obtenu

Dans l’onglet `Preview` :

- `#floating-platform` est visible
- `#mid-platform` est visible
- `#levelplatform-left` reste visible
- `#wall-left` reste visible
- `#water-hazard`, `#lava-pillar-left`, `#lava-pillar-right` restent visibles
- `move-left-right` et `move-up-down` bougent réellement

Vérification effectuée :

- `#floating-platform` a bien une animation `leftAndRight`
- `#mid-platform` a bien une animation `upAndDown`
- les deux éléments changent effectivement de position dans le temps

## 6. Fichiers concernés

Modifiés ou régénérés dans la POC :

- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/preview.html`
- `tools/level-editor-poc/output/sample_level.css`
- `tools/level-editor-poc/output/sample_level.html`
- `tools/level-editor-poc/output/sample_level_levels.html`

## 7. Validation

Commande relancée :

```powershell
node .\tools\level-editor-poc\convert_editable_level_to_html.js
```

Validation locale :

- `Preview` fonctionne
- `JSON` fonctionne
- `HTML` fonctionne
- `CSS` fonctionne
- `Levels HTML` fonctionne
- `Copier` fonctionne
- les deux plateformes mobiles sont visiblement animées dans la preview

## 8. Limites restantes

Cette correction reste strictement confinée à la POC.

Elle ne modifie pas :

- `game.html`
- `js/input.js`
- `js/engine.js`
- `css/main.css`
- les vrais fichiers `levels/*.html`

## 9. État Git final

Cette étape ajoute/modifie uniquement des fichiers de la POC et le présent rapport.

Le worktree global du projet reste non propre à cause de changements préexistants hors périmètre de cette correction.

