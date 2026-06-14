# LEVEL_EDITOR_POC_COMPONENT_HIGHLIGHT_PHASE3_REPORT

## Résumé

La phase 3 du mode éditeur POC ajoute un surlignage visuel non destructif du composant sélectionné dans le `Sac évolué`.
Le halo est rendu dans la POC elle-même, au-dessus du vrai rendu du jeu, sans modifier les vrais fichiers `levels/*.html` ni le DOM du niveau.

## Méthode de mapping Sac -> DOM

- Le panneau `Sac évolué` liste les composants du niveau courant à partir du runtime réel.
- Chaque entrée porte au minimum :
  - l’ordre DOM ;
  - le tag ;
  - l’`id` ;
  - les classes ;
  - le style inline ;
  - un sélecteur lisible ;
  - une description courte.
- Lorsqu’un composant est sélectionné dans la liste, la POC réutilise ces métadonnées pour afficher le HTML dans `Edit` et calculer la zone de surlignage.

## Méthode de surlignage

- Le surlignage est une couche overlay ajoutée dans `tools/level-editor-poc/preview.html`.
- Il utilise un conteneur absolu dédié, avec une boîte visuelle et un label de composant.
- Le highlight est non destructif :
  - aucune écriture dans les fichiers niveau ;
  - aucune modification durable du DOM du jeu ;
  - aucun changement de collision ;
  - aucun changement permanent de style inline.
- La zone de surlignage est recalculée à partir des métadonnées du composant sélectionné.

## Garanties non destructives

- Le vrai jeu normal sans `debugPreview=1` reste inchangé visuellement.
- Le mode `debugPreview=1` continue d’activer `Edit` et le flux d’édition.
- Le halo ne vit que dans la POC et dans le chemin debug.
- Le refresh des composants nettoie l’ancien halo puis reconstruit la liste et la sélection courante.

## Validation niveau 6

Validation réalisée sur `http://localhost:8000/tools/level-editor-poc/preview.html` avec le niveau 6 :

- sélection d’une plateforme ;
- sélection d’un mur ;
- sélection d’une plateforme mouvante ;
- sélection de `goal` ;
- sélection d’un `hint`.

Résultat observé :

- le HTML sélectionné remplit bien `Edit` ;
- le halo se déplace vers le bon composant ;
- l’ancien halo disparaît au profit du nouveau ;
- les exemples observés incluent :
  - `div.obstacle.levelplatform`
  - `div.obstacle.wall`
  - `p.platform.obstacle.move-up-down`
  - `div#goal.obstacle.goal`
  - `div.hint`

## Validation jeu normal

Validation sur `http://localhost:8000/game.html` sans `debugPreview=1` :

- le libellé visible reste `Fenêtre des commandes HTML` ;
- `Edit` n’apparaît pas dans le body snapshot ;
- le jeu reste jouable.

## Fichiers modifiés

- [`tools/level-editor-poc/preview.html`](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html)

## État Git final

- `HEAD` courant : `4788b57`
- le worktree reste sale avec plusieurs changements déjà présents dans le dépôt ;
- cette phase ajoute le surlignage non destructif dans `preview.html` ;
- aucun commit n’a été créé.
