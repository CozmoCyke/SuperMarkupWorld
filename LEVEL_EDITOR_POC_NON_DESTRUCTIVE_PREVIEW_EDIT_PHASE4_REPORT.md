# LEVEL_EDITOR_POC_NON_DESTRUCTIVE_PREVIEW_EDIT_PHASE4_REPORT

## Résumé

La phase 4 ajoute une pré-édition non destructive dans la POC Level Editor.
Le flux devient:

- `Sac évolué`
- sélection d’un composant
- HTML envoyé dans `Edit`
- modification temporaire du HTML
- `Preview edit`
- application temporaire dans le DOM rendu du vrai jeu
- `Reset selected` pour revenir à l’état initial

Aucun fichier `levels/*.html` n’est écrit.

## Ce qui a été ajouté

- `Preview edit`
- `Reset selected`
- `Reset all preview edits`

## Comportement retenu

- Le HTML original du composant sélectionné est conservé en mémoire avant toute modification.
- `Preview edit` lit le HTML courant de l’éditeur du runtime et remplace temporairement le composant dans le DOM du jeu intégré.
- `Reset selected` restaure le composant sélectionné à partir de la copie mémoire.
- `Reset all preview edits` réinitialise toutes les modifications temporaires.
- `Refresh components` réinitialise aussi les brouillons temporaires pour repartir d’un état clair.

## Validation navigateur

Validation effectuée dans `http://localhost:8000/tools/level-editor-poc/preview.html` sur le niveau 6:

- la POC s’ouvre;
- le `Sac évolué` se remplit;
- la sélection envoie toujours le HTML dans `Edit`;
- `Preview edit` applique une modification temporaire dans le rendu du jeu;
- `Reset selected` restaure le composant;
- le jeu normal sans `debugPreview=1` reste inchangé;
- le runtime normal conserve `Fenêtre des commandes HTML`.

## Limites connues

- Cette phase reste une pré-édition temporaire, pas une écriture de fichier.
- Le comportement de `Refresh components` est volontairement conservateur: il annule les brouillons pour garder une base propre.
- Le flux reste centré sur les composants identifiés par le sac et leur HTML courant.

## Fichiers modifiés

- [`tools/level-editor-poc/preview.html`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html)

## État Git final

- `HEAD` courant: `4788b57`
- le worktree reste sale avec des changements préexistants dans le dépôt;
- aucun commit n’a été créé.
