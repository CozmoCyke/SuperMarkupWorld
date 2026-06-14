# Remove Level Editor POC Cleanup Report

## Base choisie

- Branche de travail créée depuis le snapshot archivé `39634cb`:
  `cleanup/remove-level-editor-poc`
- Raison du choix:
  le dépôt local ne contenait pas de branche `main`; la branche `master`
  présente était trop ancienne et ne contenait pas les améliorations runtime
  utiles. Le snapshot archivé `39634cb` était donc la base sûre pour retirer la
  POC sans perdre l’éditeur réel.

## Références d’archive conservées

- Branche d’archive: `archive/poc-final-state`
- Tag d’archive: `poc-final-state`
- Commit archivé: `39634cb`
- Ces références n’ont pas été modifiées pendant le cleanup.

## Fichiers supprimés

- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/editable_level_sample.json`
- `tools/level-editor-poc/output/real_level_sample.css`
- `tools/level-editor-poc/output/real_level_sample.html`
- `tools/level-editor-poc/output/real_level_sample_levels.html`
- `tools/level-editor-poc/output/sample_level.css`
- `tools/level-editor-poc/output/sample_level.html`
- `tools/level-editor-poc/output/sample_level_levels.html`
- `tools/level-editor-poc/preview.html`
- `tools/level-editor-poc/real_level_sample.json`

## Points d’entrée supprimés

- Le bouton `Level Editor POC` du menu F9.
- L’ouverture de `tools/level-editor-poc/preview.html`.
- Les sélecteurs et hooks POC résiduels encore présents dans `js/input.js`.

## Hooks JavaScript supprimés

- `window.SuperMarkupEditor` et ses méthodes exportées uniquement pour la POC.
- Les événements et ponts `SuperMarkupEditorInsertPaletteReady`.
- Les clés et helpers `__SMW_LEVEL_EDITOR_POC_*`.
- Le pont `postMessage` entre runtime et preview POC.
- La logique de synchronisation de drafts POC dans `js/game.js`.

## Éléments runtime explicitement préservés

- La fenêtre `Edit Niveau`.
- La fenêtre `Insérer`.
- Le catalogue `edit_insertable_objects_catalog.json`.
- Les catégories visibles `Base HTML`, `Construction niveau`, `Animations`.
- `Sélecteur CSS`, `img`, `a`, `TAG`.
- Les boutons `ID`, `CLASS`, `X`, `Y`, `XY`.
- Le splitter Edit/Insérer.
- La largeur minimale d’Insérer.
- F9, F10, F11 et F12.
- Le logo Super Markup World.
- Le live preview.
- Le gameplay, les collisions, les plateformes, les murs, l’eau, `goal`,
  `friend`, `deathfield`.
- Les niveaux 0 à 9.

## Références historiques conservées

- `POC_FINAL_STATE_CHECKPOINT.md`
- Les rapports d’audit et de corrections déjà présents à la racine du dépôt.
- Le catalogue JSON et les autres documents historiques du projet.

## Vérifications statiques

- `node --check js/input.js` réussi.
- `node --check js/game.js` réussi.
- `node --check js/engine.js` réussi.
- `git diff --check` réussi.
- Recherche des références actives POC dans `js/`, `game.html`, `index.html`,
  `README.md` et `LOCAL_SETUP.md`: aucune référence active restante.

## Vérification navigateur

- `http://localhost:8000/game.html` se charge.
- Le jeu, les murs et le goal sont présents.
- `Edit Niveau` et `Insérer` sont visibles.
- La palette contient 8 boutons et les 3 catégories visibles attendues:
  `Base HTML`, `Construction niveau`, `Animations`.
- Une insertion modifie bien `#htmlcommand`.
- F9 ouvre le panneau de niveaux.
- F10 affiche l’overlay des coordonnées.
- F11 affiche l’infobulle de propriété au survol d’un composant.
- F12 masque puis restaure la zone d’édition.
- Le bouton `Level Editor POC` n’existe plus.
- Aucun nouvel `console.error` n’a été observé pendant la séquence de test.
- Un `pageerror` subsiste dans le polyfill WebComponents
  (`js/webcomponentsjs/src/ShadowDOM/wrappers/Text.js`), observé dans le
  navigateur headless pendant le chargement; il ne provient pas du retrait de la
  POC.

## État Git

- Branche locale courante: `cleanup/remove-level-editor-poc`
- Branches et tags d’archive inchangés:
  - `archive/poc-final-state` pointe toujours sur `39634cb`
  - `poc-final-state` reste inchangé
- Les fichiers locaux de sécurité et les artefacts `.playwright-cli/` sont
  restés hors commit.
