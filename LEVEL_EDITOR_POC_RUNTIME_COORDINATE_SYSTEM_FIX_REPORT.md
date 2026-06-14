# LEVEL_EDITOR_POC_RUNTIME_COORDINATE_SYSTEM_FIX_REPORT

## 1. Résumé

Le mode `Runtime-like level6 preview` a été corrigé pour utiliser un seul repère de coordonnées cohérent pour :

- le fragment `level6.html`
- le mur gauche
- le mur droit
- l’eau
- le joueur
- la bulle de dialogue

Le problème venait d’un placement partiellement basé sur le conteneur de shell / page, au lieu d’un monde interne unique aligné sur le niveau.

## 2. Fichier modifié

- `tools/level-editor-poc/preview.html`

## 3. Cause exacte du placement incorrect

Avant correction, le shell runtime-like mélangeait deux repères :

- le fragment `#level6` était injecté dans une zone de preview ;
- les éléments de contexte runtime-like étaient positionnés dans un autre cadre visuel du shell.

Conséquences observées :

- le mur droit partait trop à droite ;
- l’eau se décalait vers la droite et sortait du cadre utile ;
- les éléments ne partageaient pas un vrai conteneur monde unique.

## 4. Conteneur monde retenu

Un conteneur unique a été utilisé pour le monde runtime-like :

- classe : `.preview-runtime-world`
- position : `relative`
- largeur : `1080px`
- hauteur : `540px`
- overflow : `hidden`

Ce conteneur reçoit :

- le fragment `level6.html`
- le mur gauche
- le mur droit
- l’eau
- le joueur
- la bulle de dialogue
- la tooltip locale

## 5. Coordonnées retenues

Mesures DOM après correction :

- `#level6`
  - `left: 260`
  - `top: 217.39`
  - `width: 960`
  - `height: 540`

- mur gauche
  - `left: 228`
  - `width: 80`

- mur droit
  - `left: 1260`
  - `width: 80`

- eau
  - `left: 508`
  - `width: 552`
  - `top: 735.39`
  - `height: 22`

- joueur
  - `left: 360`
  - `width: 32`

- bulle de dialogue
  - `left: 396`
  - `top: 569.84`

## 6. Comment l’eau est placée

L’eau est maintenant calculée dans le même monde que le niveau :

- elle commence après la zone solide de gauche ;
- elle se termine avant la zone solide de droite ;
- elle ne s’appuie plus sur `right: 0` ni sur la largeur du viewport ;
- elle reste un élément de contexte preview, pas un contenu de `Levels HTML`.

Valeurs retenues :

- `left: 248px` dans le monde runtime-like
- `width: 552px`

## 7. Comment le mur droit est placé

Le mur droit ne dépend plus du repère page / viewport.

Valeur retenue :

- `left: 1000px` dans le monde runtime-like

Il reste donc calé avec la zone de droite du niveau au lieu de partir trop loin à droite.

## 8. Validation faite

Vérifications effectuées dans le navigateur :

- le monde runtime-like est visible et cohérent ;
- `#level6` reste visible ;
- mur gauche visible ;
- mur droit visible ;
- eau visible en bas dans la zone utile ;
- joueur visible ;
- bulle de dialogue visible ;
- tooltip locale visible au survol du joueur ;
- plateformes mouvantes visibles et animées ;
- goal visible ;
- hints visibles ;
- `Sample POC` reste correct ;
- onglets `Preview`, `JSON`, `HTML`, `CSS`, `Levels HTML` toujours fonctionnels ;
- bouton `Copier` toujours fonctionnel ;
- bouton F9 `Level Editor POC` toujours visible dans le jeu et ouvre bien la preview.

## 9. Fichiers non modifiés

- `levels/level6.html`
- `game.html`
- `js/engine.js`
- `css/main.css`
- `css/animations.css`

## 10. État Git final

Le worktree reste non committé.

Modifications liées à cette correction :

- `tools/level-editor-poc/preview.html`
- `LEVEL_EDITOR_POC_RUNTIME_COORDINATE_SYSTEM_FIX_REPORT.md`

Note :

- `js/input.js` demeure modifié dans le worktree à cause d’une correction précédente du bouton F9 `Level Editor POC`, mais il n’a pas été modifié dans cette étape-ci.

