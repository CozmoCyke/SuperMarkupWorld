# LEVEL_EDITOR_POC_VISIBLE_REAL_COMPONENTS_FIX_REPORT

## 1. Résumé

La preview isolée du Level Editor POC a été ajustée pour rendre visibles les composants réels du jeu dans la vue `Preview`, tout en gardant l’environnement totalement isolé du runtime principal.

Le point clé :

- la vue `Levels HTML` reste fidèle au format réel des fichiers `levels/*.html`
- la preview isolée ajoute maintenant des aides visuelles locales dans la CSS générée afin de rendre lisibles les vrais composants du jeu

## 2. Cause identifiée

Les éléments comme `#goal`, `#friend`, `#wall-left` et `#water-hazard` existaient bien dans le DOM de la preview, mais certains restaient difficiles à voir parce que :

- leur apparence réelle dépend partiellement de styles runtime du jeu
- certains styles inline ou de niveau empêchaient une visibilité suffisante dans l’environnement POC
- `#water-hazard` gardait un `z-index` inline trop bas pour la preview

## 3. Vérifications effectuées

Composants vérifiés dans la preview isolée :

- `#goal`
- `#wall-left`
- `#water-hazard`
- `#friend`
- `#guy`

Vérifications faites :

- existence DOM confirmée
- largeur et hauteur confirmées
- affichage visuel confirmé
- `#water-hazard` rendu visible malgré son `z-index` réaliste, grâce à un fallback local de preview

## 4. Correction appliquée

Le correctif a été appliqué uniquement dans la POC :

- `tools/level-editor-poc/convert_editable_level_to_html.js`

La CSS générée inclut maintenant des aides de prévisualisation locales pour :

- `.goal`
- `.friend`
- `#guy`
- `.wall`
- `.levelplatform`
- `.platform`
- `.platform-no-bottom`
- `.water`
- `.deathfield`
- `.hint`

Et pour le cas le plus délicat :

- `#water-hazard` reçoit un fallback local de visibilité avec `z-index: 1 !important`

## 5. Fichiers concernés

Mis à jour dans la POC :

- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/output/sample_level.css`
- `tools/level-editor-poc/output/sample_level.html`
- `tools/level-editor-poc/output/sample_level_levels.html`

La preview isolée existante continue d’utiliser :

- `tools/level-editor-poc/preview.html`

## 6. Validation

Validation locale effectuée sous Windows dans la preview isolée.

Commande relancée :

```powershell
node .\tools\level-editor-poc\convert_editable_level_to_html.js
```

Résultats observés :

- `#goal` visible
- `#wall-left` visible
- `#friend` visible
- `#water-hazard` visible
- `Preview`, `JSON`, `HTML`, `CSS`, `Levels HTML` toujours fonctionnels
- `Copier` fonctionne toujours sur la vue active

## 7. Limites restantes

Cette correction ne modifie toujours pas :

- `game.html`
- `js/input.js`
- `js/engine.js`
- `css/main.css`
- les vrais fichiers `levels/*.html`

La preview reste un environnement POC séparé, pas le runtime du jeu.

## 8. État Git final

Cette étape ajoute/modifie uniquement des fichiers de la POC et le présent rapport.

Le worktree global du projet reste non propre à cause de changements préexistants hors périmètre de cette correction.

