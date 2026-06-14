# LEVEL_EDITOR_POC_LEVEL6_WATER_RIGHT_WALL_ALIGNMENT_FIX_REPORT

## 1. Résumé

Cette étape corrige uniquement la position de l’eau dans le mode `Runtime-like level6 preview`.

L’eau était revenue, mais elle n’était pas encore contrainte correctement entre les deux murs du shell runtime-like. Elle a maintenant été recalée sur les bords intérieurs des murs gauche et droit.

## 2. Fichiers modifiés

- `tools/level-editor-poc/preview.html`
- `LEVEL_EDITOR_POC_LEVEL6_WATER_RIGHT_WALL_ALIGNMENT_FIX_REPORT.md`

## 3. Ancienne position fautive de l’eau

Avant cette correction, l’eau était encore placée trop largement et pouvait apparaître hors de la zone interne utile du terrain.

Le problème venait du fait qu’elle n’était pas calculée à partir des bords intérieurs des murs, mais à partir d’une logique trop large de shell/runtime-like.

## 4. Nouvelle position de l’eau

L’eau est maintenant positionnée entre les deux murs du shell runtime-like, en bas du terrain.

Coordonnées mesurées dans le repère du shell :

- bord intérieur du mur gauche : `29`
- bord intérieur du mur droit : `592`
- eau gauche : `29`
- eau droite : `592`

Cela respecte la règle demandée :

```js
water.left >= leftWall.innerRight
water.right <= rightWall.innerLeft
```

La vérification DOM donne bien :

- `leftInner = 29`
- `rightInner = 592`
- `waterLeft = 29`
- `waterRight = 592`
- condition vérifiée : `true`

## 5. Logique de placement retenue

La preview runtime-like calcule maintenant l’eau à partir des bords intérieurs des murs :

- bord intérieur du mur gauche = bord droit visible du mur gauche ;
- bord intérieur du mur droit = bord gauche visible du mur droit ;
- l’eau commence au bord intérieur du mur gauche ;
- l’eau se termine au bord intérieur du mur droit ;
- l’eau reste contenue dans le shell runtime-like ;
- l’eau n’est plus placée après le mur droit.

## 6. Validation visuelle faite

Vérifications effectuées dans le navigateur :

- l’eau est visible en bas ;
- l’eau est bien entre les deux murs ;
- l’eau ne dépasse plus le mur droit ;
- l’eau n’est plus placée après le mur droit ;
- les murs restent visibles ;
- les plateformes mouvantes restent visibles et animées ;
- le joueur, le goal et les hints restent visibles ;
- `Sample POC` reste correct ;
- les onglets `Preview`, `JSON`, `HTML`, `CSS`, `Levels HTML` fonctionnent encore ;
- le bouton `Copier` fonctionne encore ;
- le bouton F9 `Level Editor POC` ouvre encore la preview.

## 7. État Git final

Le worktree reste non committé.

État pertinent au moment de ce rapport :

- `tools/level-editor-poc/preview.html` est modifié par cette correction ;
- `js/input.js` reste modifié dans le worktree par une correction antérieure, mais il n’a pas été touché dans cette étape ;
- ce rapport est nouvellement ajouté.

