# LEVEL_EDITOR_POC_PREVIEW_MISSING_COMPONENTS_FIX_REPORT

## 1. Résumé

L’onglet `Preview` de la POC Level Editor a été corrigé pour rendre visibles tous les vrais composants du sample, sans toucher au runtime principal.

Le problème ne venait pas d’un manque de DOM dans la plupart des cas, mais d’un manque de styles de fallback locaux dans la CSS générée de la POC.

## 2. Composants investigués

Composants vérifiés dans l’onglet `Preview` :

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

## 3. Vérifications effectuées

Vérification du DOM :

- les composants existent bien dans la preview
- la vue `Levels HTML` contient bien le fragment simplifié runtime
- la vue `HTML` reste la version riche et commentée

Vérification des styles calculés dans la preview :

- `#levelplatform-left` : visible, avec largeur, hauteur et fond
- `#wall-left` : visible, avec largeur, hauteur et fond
- `#floating-platform` : visible, rendu en `block` malgré le tag `span`
- `#water-hazard` : visible malgré un `z-index` réaliste
- `#lava-pillar-left` et `#lava-pillar-right` : visibles après fallback local

## 4. Cause identifiée

Les éléments suivants dépendaient trop du contexte runtime du jeu pour être lisibles dans la preview isolée :

- `#wall-left`
- `#floating-platform`
- `#water-hazard`
- `#lava-pillar-left`
- `#lava-pillar-right`

Causes principales :

- styles inline trop faibles pour la preview
- composants sans taille propre
- `span` utilisé comme plateforme
- `z-index` négatif ou trop bas dans le contexte de la preview
- absence de certains effets visuels du runtime principal

## 5. Correction appliquée

La correction a été faite uniquement dans la POC :

- `tools/level-editor-poc/convert_editable_level_to_html.js`

La CSS générée inclut maintenant des fallbacks visuels locaux pour :

- `.goal`
- `.friend`
- `#guy`
- `.wall`
- `.levelplatform`
- `.platform`
- `.platform-no-bottom`
- `.water`
- `.deathfield`
- `#water-hazard`
- `#lava-pillar-left`
- `#lava-pillar-right`

Effets recherchés :

- rendre les composants lisibles dans la preview isolée
- conserver la vue `Levels HTML` fidèle au format runtime
- ne modifier aucun fichier du moteur principal

## 6. Fichiers concernés

Modifiés ou régénérés dans la POC :

- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/output/sample_level.css`
- `tools/level-editor-poc/output/sample_level.html`
- `tools/level-editor-poc/output/sample_level_levels.html`

La preview existante reste :

- `tools/level-editor-poc/preview.html`

## 7. Validation

Commande relancée :

```powershell
node .\tools\level-editor-poc\convert_editable_level_to_html.js
```

Vérification locale dans le navigateur :

- `Preview` fonctionne
- `JSON` fonctionne
- `HTML` fonctionne
- `CSS` fonctionne
- `Levels HTML` fonctionne
- `Copier` fonctionne sur l’onglet actif

Résultat visuel :

- `#levelplatform-left` visible
- `#wall-left` visible
- `#floating-platform` visible
- `#water-hazard` visible
- `#lava-pillar-left` visible
- `#lava-pillar-right` visible
- `#goal`, `#friend`, `#guy`, `#hint-1` visibles

## 8. Limites restantes

Cette correction reste strictement locale à la POC.

Elle ne modifie pas :

- `game.html`
- `js/input.js`
- `js/engine.js`
- `css/main.css`
- les vrais fichiers `levels/*.html`

## 9. État Git final

Cette étape ajoute/modifie uniquement des fichiers de la POC et le présent rapport.

Le worktree global du projet reste non propre à cause de changements préexistants hors périmètre de cette correction.

