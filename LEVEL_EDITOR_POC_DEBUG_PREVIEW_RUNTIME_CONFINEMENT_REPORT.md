# LEVEL_EDITOR_POC_DEBUG_PREVIEW_RUNTIME_CONFINEMENT_REPORT

## Lignes modifiees dans `js/game.js`
- `32-45`: declaration du mode debug preview et des cles localStorage du pont.
- `45-282`: helpers de publication, lecture, application et repli du pont runtime/debug.
- `367-446`: publication des composants du niveau courant et re-application des brouillons uniquement en mode debug preview.
- `491-570`: helpers debug de niveau et initialisation conditionnelle du contenu `Edit`.

## Condition exacte de confinement debug
- Le confinement repose sur `window.__SMW_DEBUG_PREVIEW__`, derive de:
  - `debugPreview=1`
  - `preview=1`
  - `runtimePreview=1`
- Tous les effets runtime du pont sont bloques par `if (window.__SMW_DEBUG_PREVIEW__)`.
- Les publications et applications de brouillons ne s'executent que si ce drapeau est actif.

## Validation jeu normal
- Ouverture de `http://127.0.0.1:8000/game.html` sans `debugPreview=1`.
- Le libelle visible reste `Fenêtre des commandes HTML`.
- Le screenshot du jeu normal ne montre pas `Edit`.
- Aucun store de brouillons n'est active dans ce mode.
- Le chargement normal du jeu reste sur le pipeline habituel.
- Le gameplay reste identique.
- F9 et F10 ne sont pas modifies par ce confinement; aucun chemin normal n'a ete rebranche sur le pont debug.

## Validation mode POC
- Ouverture de `http://127.0.0.1:8000/tools/level-editor-poc/preview.html`.
- Le niveau 6 se charge dans le rendu debug.
- `goal` modifie via `Edit` a bien ete applique au runtime et exporte.
- Un composant sans `id` a aussi ete applique et exporte correctement.
- `Reset all` restaure l'etat d'origine et vide les brouillons.
- Les logs navigateur sont restes propres.

## Absence d'ecriture dans les niveaux
- Aucun fichier `levels/*.html` n'a ete ecrit pour ce correctif.
- Le pont s'appuie sur l'etat en memoire et `localStorage` debug, pas sur une ecriture disque.

## Fichiers modifies
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\tools\level-editor-poc\preview.html`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\game.js`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\LEVEL_EDITOR_POC_EDIT_RUNTIME_BRIDGE_FIX_REPORT.md`

## Etat Git final
- Pas de commit.
- Le worktree contient toujours des modifications preexistantes non liees a cette tache.
- Le correctif de confinement est minimal et documente.
