# Teen Safe First Patch Plan

Date: 2026-06-03
Reference commit: `0f784de Add initial French localization`
Branch: `fr-localization-v0-1`

## Objectif du premier patch

Faire uniquement des changements de texte, sans JavaScript, sans CSS, sans changement de structure, avec priorité au niveau 6 et aux consignes ambiguës.

## Portée autorisée

- texte uniquement;
- pas de logique;
- pas d’HTML structurel;
- pas de styles;
- pas de nouveaux éléments interactifs.

## Fichiers visés en premier

- `levels/level6.html`
- `levels/level3.html`
- `levels/level4.html`
- `levels/level5.html`
- si nécessaire, une micro-retouche de `levels/level0.html`

## Changements texte proposés

### Niveau 6

- rendre la première phrase plus directe;
- expliquer plus clairement que `p` se comporte différemment de `div`;
- garder la formulation courte et lisible;
- éviter une phrase trop littérale ou trop mystérieuse.

### Niveau 3

- ajouter ou conserver un exemple très simple sur `px` et `%`;
- utiliser une formulation courte et concrète.

### Niveau 4

- raccourcir la consigne sur `width`;
- séparer l’idée “régler le bas et la gauche” de “modifier la largeur”.

### Niveau 5

- préciser qu’il faut changer la hauteur pendant l’action de saut;
- éviter une phrase trop elliptique.

### Niveau 0

- garder une formulation très simple pour l’entrée en matière;
- préserver le vocabulaire pédagogique de base.

## Ce qu’il ne faut pas faire

- ne pas modifier `js/game.js`;
- ne pas modifier `js/engine.js`;
- ne pas modifier `js/input.js`;
- ne pas modifier `css/*.css`;
- ne pas modifier la structure des niveaux;
- ne pas ajouter de nouveaux effets ou aides techniques.

## Méthode de test

- ouvrir les niveaux modifiés dans le navigateur;
- vérifier que chaque consigne reste lisible;
- vérifier que le niveau 6 est plus clair que la version actuelle;
- vérifier qu’aucun texte n’est trop long ou cassé visuellement;
- vérifier que les accents s’affichent bien.

## Critères de réussite

- le jeu reste identique dans son fonctionnement;
- seuls les textes changent;
- le niveau 6 devient plus compréhensible;
- les autres consignes sont plus directes et moins ambiguës;
- aucun problème visuel nouveau n’apparaît.

## Retour arrière

- si un texte pose problème, revenir uniquement sur le fichier concerné;
- si le niveau 6 devient trop verbeux, raccourcir avant d’ajouter quoi que ce soit d’autre;
- garder ce patch isolé pour pouvoir le valider rapidement.

## Conclusion

Ce premier patch doit rester purement éditorial. Le but est de rendre les consignes plus intelligentes et plus claires, sans toucher à la mécanique du jeu.
