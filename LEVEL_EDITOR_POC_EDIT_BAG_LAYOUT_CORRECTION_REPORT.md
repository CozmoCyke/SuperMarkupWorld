# LEVEL_EDITOR_POC_EDIT_BAG_LAYOUT_CORRECTION_REPORT

## Erreur d’interprétation corrigée
La première implémentation avait créé une nouvelle fenêtre `Edit` séparée dans la POC. Ce n’était pas la bonne direction.

La correction revient à l’idée initiale:
- renommer la fenêtre existante du runtime en `Edit`;
- garder le `Sac évolué` à droite de cette zone;
- ne pas dupliquer l’éditeur dans une nouvelle fenêtre basse.

## Suppression de la nouvelle fenêtre `Edit`
- Le faux panneau `Edit` ajouté en bas dans `preview.html` a été retiré.
- La vue `Preview` ne conserve plus que le vrai rendu du jeu à gauche et le `Sac évolué` à droite.

## Renommage de la fenêtre existante
- Dans [`game.html`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/game.html), le libellé visible `Fenêtre des commandes HTML` a été remplacé par `Edit`.
- Le runtime debug continue d’afficher le vrai éditeur du jeu.

## Placement du Sac évolué
- Le `Sac évolué` reste dans la POC à droite de la zone de jeu.
- Il est maintenant piloté comme un panneau de composants lié au runtime du jeu.
- Le sac reste aligné à la hauteur utile de l’éditeur/runtime visible.

## Clic composant -> code dans `Edit`
- La listbox du sac conserve les composants détectés du niveau courant.
- Cliquer ou sélectionner un composant met à jour le HTML sélectionné dans l’état POC.
- Le code sélectionné est propagé vers l’éditeur `Edit` du runtime debug.

## Sauvegarde locale du code sélectionné
- Le HTML sélectionné est mémorisé côté POC dans un état local.
- Le runtime debug du jeu lit cet état pour restaurer l’éditeur.
- La sélection reste réutilisable après `Refresh components`.

## Validation navigateur
Validations faites sur le navigateur local:
- la preview POC s’ouvre;
- le vrai rendu du jeu reste visible;
- le `Sac évolué` remonte bien `10 éléments` sur le niveau 6;
- un composant sélectionné met bien à jour le HTML visible dans l’éditeur du runtime;
- après rafraîchissement, la sélection et le contenu restent cohérents;
- le runtime debug ouvert avec `debugPreview=1&v=level-editor-poc-20260612-edit-bag-sync` affiche `Edit` à la place de l’ancien titre;
- le champ `textarea` du runtime montre le HTML sélectionné;
- les onglets `Preview`, `JSON`, `HTML`, `CSS`, `Levels HTML` restent présents;
- `Copier` reste inchangé de cette passe.

## Fichiers modifiés
- [`tools/level-editor-poc/preview.html`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html)
- [`game.html`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/game.html)
- [`js/game.js`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/game.js)
- [`LEVEL_EDITOR_POC_EDIT_BAG_LAYOUT_CORRECTION_REPORT.md`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/LEVEL_EDITOR_POC_EDIT_BAG_LAYOUT_CORRECTION_REPORT.md)

## État Git final
- Aucun commit n’a été créé.
- Le worktree reste modifié localement.
- Le commit de base observé pendant la validation est `4788b57`.
- D’autres fichiers du dépôt sont déjà modifiés dans le worktree; ils n’ont pas été réécrits par cette correction.
