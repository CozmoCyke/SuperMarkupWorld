# LEVEL_EDITOR_POC_DEBUG_ONLY_EDIT_LABEL_HARDENING_REPORT

## Cause de la fuite
Le label `Edit` avait fini par être visible hors du chemin debug parce que la correction précédente ne séparait pas assez nettement:
- le libellé statique du runtime;
- l’override JS réservé à `debugPreview=1`.

En pratique, le runtime normal devait conserver `Fenêtre des commandes HTML`, tandis que le mode debug devait seulement l’écraser en `Edit`.

## Correction appliquée
- [`game.html`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/game.html) a été restauré avec le libellé statique d’origine: `Fenêtre des commandes HTML`.
- [`js/game.js`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/game.js) applique maintenant `Edit` uniquement quand `window.__SMW_DEBUG_PREVIEW__` est vrai.
- Les scripts du runtime ont reçu un cache-buster de version dans [`game.html`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/game.html) pour forcer le chargement des JS modifiés.

## Preuve jeu normal sans `debugPreview=1`
Validation navigateur sur `http://localhost:8000/game.html`:
- le texte `Edit` n’apparaît pas;
- le texte original `Fenêtre des commandes HTML` reste visible;
- le jeu normal s’ouvre sans plantage.

## Preuve POC avec `debugPreview=1`
Validation navigateur sur `http://localhost:8000/game.html?level=6&debugPreview=1&v=level-editor-poc-20260612-edit-bag-sync`:
- le runtime affiche `Edit`;
- le champ `textarea` reçoit le HTML du composant sélectionné;
- le flux debug reste actif.

## Validation du flux Sac évolué -> Edit
Validation sur [`tools/level-editor-poc/preview.html`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html):
- le `Sac évolué` remonte 10 composants sur le niveau 6;
- cliquer/sélectionner un composant met à jour l’éditeur `Edit` avec le HTML du composant;
- `Refresh components` reste fonctionnel après sélection;
- le rendu intégré reste basé sur `debugPreview=1`.

## F9 et bouton Level Editor POC
- Le handler F9 reste présent dans [`js/input.js`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/input.js) et le bouton `Level Editor POC` reste créé dans le runtime.
- Cette passe n’a pas modifié ce flux.
- Le code de la commande debug est resté inchangé hors durcissement du label.

## Fichiers modifiés
- [`game.html`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/game.html)
- [`js/game.js`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/game.js)
- [`LEVEL_EDITOR_POC_DEBUG_ONLY_EDIT_LABEL_HARDENING_REPORT.md`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/LEVEL_EDITOR_POC_DEBUG_ONLY_EDIT_LABEL_HARDENING_REPORT.md)

## État Git final
- Aucun commit n’a été créé.
- Le worktree reste modifié localement.
