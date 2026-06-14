# LEVEL_EDITOR_POC_EDIT_AND_COMPONENT_BAG_LAYOUT_REPORT

## Résumé
Le sac de composants a été repositionné dans la zone d’édition de la Preview POC, à côté d’un panneau `Edit` plus clair et redimensionnable verticalement.

Le vrai rendu du jeu reste la référence. La POC ne revient pas au shell runtime-like inventé.

## Changement de nom
- Le titre visible du panneau d’édition est maintenant `Edit`.
- Le panneau de droite est intitulé `Sac évolué`.

## Nouvelle organisation
- `Edit` est affiché à gauche.
- `Sac évolué` est affiché à droite.
- Les deux panneaux sont alignés horizontalement dans la zone basse de la vue `Preview`.
- Le vrai jeu reste visible au-dessus, dans la même preview.

## Règles de redimensionnement
- `Edit` est redimensionnable verticalement avec `resize: vertical`.
- `Edit` conserve une largeur stable.
- Le panneau utilise `overflow: auto`.
- La largeur reste bornée par des contraintes de type `min-width: 50vw` et `max-width: 960px`.
- Le sac suit la hauteur du panneau `Edit` via synchronisation CSS/JS.

## Comment le DOM du niveau est scanné
- La POC continue d’utiliser l’iframe du vrai jeu en mode `Real game render`.
- Le scan cible le DOM du niveau courant dans le runtime réel.
- Le filtrage repose sur des sélecteurs de type :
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
- Les métadonnées collectées incluent :
  - tag
  - id
  - classes
  - style inline
  - ordre DOM
  - sélecteur lisible
  - courte description locale

## Exemples détectés en niveau 6
Après rafraîchissement du sac, la listbox contient notamment :
- `div.obstacle.levelplatform`
- `div.obstacle.wall`
- `p.platform.obstacle.move-up-down`
- `p.platform.obstacle.move-up-down-alt`
- `div#goal.obstacle.goal`
- `div.hint`

Le niveau 6 a remonté `10 éléments` dans le sac.

## Validation navigateur
Validation faite dans le navigateur local sur la POC :
- La page `http://localhost:8000/tools/level-editor-poc/preview.html` s’ouvre.
- La vue `Preview` affiche le vrai rendu du jeu.
- Le panneau `Edit` apparaît à gauche.
- Le `Sac évolué` apparaît à droite.
- La hauteur du panneau `Edit` est redimensionnable verticalement.
- Le sac suit la hauteur du panneau d’édition.
- `Refresh components` remplit bien le sac avec les composants du niveau courant.
- Le niveau 6 remonte bien `10 éléments` après rafraîchissement.
- Le contrôle de source reste présent dans la POC et les onglets `Preview`, `JSON`, `HTML`, `CSS`, `Levels HTML` restent accessibles.

Validation sur le vrai jeu :
- Le menu debug contient toujours la combobox de niveaux.
- Le bouton `Level Editor POC` est toujours présent dans le runtime du jeu.
- Le DOM du jeu affiche encore le libellé `Fenêtre des commandes HTML`, `Créer`, et `Level Editor POC`.
- La validation clavier F9 a déjà été confirmée plus tôt dans la session; cette passe a surtout recontrôlé la présence et le contenu du menu.

## Ce qui fonctionne encore
- Le vrai rendu du jeu reste la base.
- `Refresh components` fonctionne.
- La listbox se remplit sur le niveau réel.
- Les onglets existants restent accessibles.
- Le vrai runtime du jeu et le bouton debug POC restent présents.

## Limites connues
- Le basculement automatique de source via certaines interactions de navigateur s’est montré fragile dans la couche d’automatisation. Le contrôle reste visible, mais la validation entièrement automatisée du passage `Sample POC` / `Real game render` n’a pas été stabilisée dans cette passe.
- Le bouton `Copier` était déjà signalé avec `Erreur copie` dans les validations précédentes de la session. Ce jalon n’a pas cherché à le re-réparer.
- Le dépôt contient déjà d’autres changements locaux hors de cette tâche. Ils n’ont pas été modifiés ici.

## Fichiers modifiés
- `tools/level-editor-poc/preview.html`
- `LEVEL_EDITOR_POC_EDIT_AND_COMPONENT_BAG_LAYOUT_REPORT.md`

## État Git final
- Aucun commit n’a été créé.
- Le worktree reste modifié localement.
- Cette étape est livrée comme checkpoint de mise en page, sans écriture dans les niveaux.
