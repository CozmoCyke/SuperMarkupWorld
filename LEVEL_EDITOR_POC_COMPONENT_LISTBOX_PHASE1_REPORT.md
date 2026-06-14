# LEVEL_EDITOR_POC_COMPONENT_LISTBOX_PHASE1_REPORT

## Architecture retenue

La Preview POC reste fondée sur le vrai rendu du jeu. La première étape éditeur ajoute seulement un panneau latéral en lecture seule:

- à gauche, le vrai jeu rendu dans l’iframe;
- à droite, un panneau `Components` / `Sac de composants`;
- un bouton manuel `Refresh components` pour rescanner le niveau courant.

Le panneau ne modifie rien:

- pas de déplacement;
- pas d’édition;
- pas d’écriture dans les fichiers de niveau;
- pas de retour au shell runtime-like inventé.

## Comment le DOM du niveau est scanné

Le scan se fait directement dans le DOM du niveau affiché:

- en mode `Real game render`, le code lit le document de l’iframe same-origin;
- il cible le conteneur de jeu réel, `document.querySelector('.game-window')`;
- en mode `Sample POC`, le scan retombe sur le contenu rendu dans la zone de preview;
- le scan prend uniquement les enfants directs du conteneur de niveau courant.

Ce choix évite de mélanger l’UI du jeu, la toolbar de la POC, les onglets et les autres éléments hors niveau.

## Comment les composants sont filtrés

Le filtre conserve les éléments utiles au niveau:

- `.obstacle`
- `.platform`
- `.platform-no-bottom`
- `.levelplatform`
- `.wall`
- `.water`
- `.deathfield`
- `.lava-pillar-left`
- `.lava-pillar-right`
- `#goal`
- `.hint`
- `#friend`

Pour chaque composant conservé, la listbox affiche un libellé lisible et le panneau détaille:

- ordre DOM;
- tag;
- id;
- classes;
- style inline;
- sélecteur lisible;
- description locale courte.

## Exemples détectés dans le niveau 6

Sur le niveau 6 réel, la listbox affiche notamment:

- `div.obstacle.levelplatform`
- `div.obstacle.wall`
- `p.platform.obstacle.move-up-down`
- `p.platform.obstacle.move-up-down-alt`
- `div#goal.obstacle.goal`
- `div.hint`

La liste détectée sur le niveau 6 comporte actuellement 10 éléments, avec les deux hints et les plateformes / murs réels du niveau.

## Limites connues

Cette première étape est volontairement en lecture seule.

Donc elle ne fait pas encore:

- l’édition des attributs;
- le drag & drop;
- le déplacement des composants;
- l’écriture dans les niveaux;
- le surlignage du composant sélectionné dans le jeu.

Le bouton `Refresh components` est manuel pour rester sûr pendant cette phase.

Validation navigateur:

- la Preview POC s’ouvre;
- `Real game render` charge le vrai jeu;
- la listbox se remplit pour le niveau 6;
- `Sample POC` reste accessible et produit aussi une liste cohérente;
- les onglets `Preview`, `JSON`, `HTML`, `CSS`, `Levels HTML` restent fonctionnels.

Limite de validation observée:

- le bouton `Copier` renvoie encore `Erreur copie` dans l’in-app browser de validation;
- le menu F9 du jeu intégré n’a pas pu être re-simulé proprement par les outils de validation du navigateur intégré, mais la logique et le bouton `Level Editor POC` du runtime principal restent inchangés.

## Fichiers modifiés

- [`/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html`](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html)
- [`/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/LEVEL_EDITOR_POC_COMPONENT_LISTBOX_PHASE1_REPORT.md`](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/LEVEL_EDITOR_POC_COMPONENT_LISTBOX_PHASE1_REPORT.md)

## État Git final

Le worktree reste sale, avec plusieurs modifications préexistantes déjà présentes dans le dépôt.

Pour cette étape, mes changements se limitent à `tools/level-editor-poc/preview.html` et à ce rapport.
