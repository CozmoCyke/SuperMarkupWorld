# DEBUG_MENU_LEVEL_EDITOR_POC_BUTTON_REPORT

## 1. Résumé

Le menu debug F9 du jeu contient désormais un bouton `Level Editor POC` qui ouvre la Preview isolée du Level Editor dans un nouvel onglet.

La modification a été faite sans toucher à `game.html`, sans modifier le gameplay, et sans brancher la preview dans le moteur principal.

## 2. Fichier modifié

- `js/input.js`

## 3. Principe de l’implémentation

Le bouton a été injecté dynamiquement dans le panneau debug existant :

- il apparaît dans `#debug-level-panel` ;
- il est ajouté à côté du bouton `Charger` ;
- il ouvre `tools/level-editor-poc/preview.html` via `window.open(...)` ;
- il reste indépendant du runtime principal.

## 4. Protection de l’interface

Pour éviter les régressions côté sac / tooltip / capture :

- `#debug-level-panel`
- `#debug-level-select`
- `#debug-level-load`
- `#debug-level-poc-open`

ont été exclus des zones capturables et des tooltips de composant.

## 5. Validation effectuée

Vérifications faites sur le jeu réel :

- F9 ouvre bien le menu debug ;
- le bouton `Level Editor POC` est visible ;
- un clic ouvre `http://127.0.0.1:8000/tools/level-editor-poc/preview.html` dans un nouvel onglet ;
- le menu debug continue de fonctionner ;
- le bouton n’ajoute pas de nouvelle régression visible sur la capture d’éléments.

## 6. Comportement observé

La page du jeu contient encore une erreur runtime déjà présente lors de l’inspection :

- `Cannot read properties of undefined (reading 'prototype')`

Cette erreur n’a pas été introduite par la modification du bouton POC. Le bouton lui-même fonctionne correctement.

## 7. Points vérifiés après clic

- le panneau debug reste accessible ;
- le sélecteur de niveau reste présent ;
- le bouton `Charger` reste présent ;
- le bouton `Level Editor POC` ouvre la preview isolée ;
- l’onglet ouvert affiche bien la Preview POC.

## 8. État Git

Le worktree reste non committé, avec des modifications locales préexistantes dans le dépôt.

