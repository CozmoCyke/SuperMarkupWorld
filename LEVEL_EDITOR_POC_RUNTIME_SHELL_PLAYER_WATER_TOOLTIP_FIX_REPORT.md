# LEVEL_EDITOR_POC_RUNTIME_SHELL_PLAYER_WATER_TOOLTIP_FIX_REPORT

## 1. Résumé

Les derniers problèmes visibles du mode `Runtime-like level6 preview` ont été corrigés dans la Preview POC :

- l’eau est maintenant visible en bas, entre les murs ;
- le mur droit est replacé dans la limite du shell ;
- le joueur est reconnu par une tooltip locale au survol ;
- la bulle de dialogue est plus proche du joueur et affiche enfin un dessin de bulle.

## 2. Fichier modifié

- `tools/level-editor-poc/preview.html`

## 3. Ce qui a été vérifié dans le navigateur

Page inspectée :

- `http://localhost:8000/tools/level-editor-poc/preview.html`

Mode inspecté :

- `Runtime-like level6 preview`

Rectangles DOM vérifiés :

- shell runtime-like
- mur gauche
- mur droit
- eau
- joueur
- bulle de dialogue
- fragment `level6`

## 4. Cause exacte de l’eau hors écran

Cause observée avant correction :

- la barre d’eau du shell runtime-like était rendue comme une couche large, alignée sur le shell plutôt que recentrée entre les murs ;
- elle était donc visuellement perçue comme en dehors de la zone de jeu utile, au lieu d’être placée entre les deux murs.

Correction appliquée :

- `left: 80px`;
- `width: calc(100% - 160px)`;
- conservation d’un rendu local basé sur le comportement déjà validé du `Sample POC`.

## 5. Cause exacte du mur droit hors limite

Cause observée avant correction :

- le mur droit utilisait un décalage local trop large (`right: -16px`), ce qui le faisait dépasser la bordure du shell.

Correction appliquée :

- passage à `right: 0`;
- conservation d’une hauteur limitée au shell runtime-like ;
- alignement cohérent avec le mur gauche.

## 6. Cause exacte de la tooltip qui ignorait le joueur

Cause observée avant correction :

- le joueur du shell runtime-like était décoratif ;
- il n’avait pas de tooltip locale dédiée ;
- aucun handler de survol n’existait dans la preview isolée pour décrire ce joueur.

Correction appliquée :

- ajout d’un `id="guy"` au joueur runtime-like ;
- ajout d’un label et d’attributs de preview ;
- ajout d’une tooltip locale dans `preview.html` qui affiche :
  - le nom,
  - le tag,
  - l’ID,
  - les classes,
  - le sélecteur CSS ;
- validation réelle au survol de la souris.

Résultat observé :

- la tooltip s’affiche bien ;
- elle décrit le joueur ;
- elle affiche notamment `Tag DIV`, `ID guy`, `Class collider preview-runtime-guy`, `CSS #guy`.

## 7. Cause exacte de la bulle trop haute et sans dessin

Cause observée avant correction :

- la bulle de dialogue était placée trop haut par rapport au joueur ;
- elle n’avait pas encore un dessin de bulle suffisamment lisible autour du texte.

Correction appliquée :

- repositionnement plus bas, près du joueur ;
- ajout d’un contour plus lisible ;
- ajout d’un `border-radius` ;
- ajout d’une petite pointe pseudo-élément ;
- conservation d’un z-index au-dessus du joueur et du fond.

## 8. Validation faite

Vérifications réussies dans la preview POC :

- mur gauche visible ;
- mur droit visible et dans les limites du shell ;
- eau visible en bas entre les murs ;
- joueur visible ;
- tooltip visible au survol du joueur ;
- bulle de dialogue proche du joueur et lisible ;
- plateformes mouvantes visibles et animées ;
- goal visible ;
- hints visibles ;
- fond gris / texturé conservé ;
- onglets `Preview`, `JSON`, `HTML`, `CSS`, `Levels HTML` toujours fonctionnels ;
- bouton `Copier` toujours fonctionnel ;
- `Sample POC` toujours correct.

Vérifications réussies dans le vrai jeu :

- `F9` ouvre le menu debug ;
- la combobox de niveaux reste présente ;
- le bouton `Level Editor POC` reste visible ;
- le bouton ouvre bien `http://localhost:8000/tools/level-editor-poc/preview.html`.

## 9. Fichiers non touchés par cette correction

- `levels/level6.html`
- `game.html`
- `js/engine.js`
- `css/main.css`
- `css/animations.css`

## 10. État Git final

Le worktree reste non committé.

Fichiers de cette correction :

- `tools/level-editor-poc/preview.html`
- `LEVEL_EDITOR_POC_RUNTIME_SHELL_PLAYER_WATER_TOOLTIP_FIX_REPORT.md`

Note :

- `js/input.js` reste modifié dans le worktree à cause de l’intégration précédente du bouton F9 `Level Editor POC`, mais il n’a pas été changé dans cette correction-ci.

