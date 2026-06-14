# ID vs Class Level 7 Patch Report

## Fichiers modifiés

- `levels/level7.html`

## Changement appliqué

Le hint du niveau 7 a été remplacé par un texte pédagogique plus explicite:

- `#id` vise un seul objet;
- `.class` vise une famille d'objets;
- la tooltip aide à choisir le bon sélecteur;
- certaines classes du niveau servent aussi à la logique du jeu.

## Justification pédagogique

Ce texte transforme `level7` en micro-leçon d'observation:

- l'élève compare l'identité d'un objet et une famille d'objets;
- il voit que la tooltip donne les indices nécessaires;
- il comprend que certaines classes ne sont pas juste décoratives, mais aussi utilisées par le jeu.

## Vérification syntaxique

- Une vérification syntaxique automatique avec `node --check` n'est pas adaptée à un fichier HTML import.
- Le contenu a donc été validé par inspection du diff et par QA navigateur.

## Vérification navigateur

- URL testée: `http://127.0.0.1:8000/levels/level7.html`
- Le hint s'affiche correctement.
- Le texte est lisible et reste court.
- La tooltip enrichie reste disponible via le système déjà patché.

## Erreurs console

- Aucune erreur console observée pendant la QA du niveau 7.

## Ce qui n'a pas changé

- `js/engine.js`
- `js/input.js`
- `game.html`
- `css/main.css`
- les autres niveaux
- les `id`
- les classes techniques
- la validation
- le gameplay

## État Git

- `levels/level7.html` modifié
- les autres fichiers déjà modifiés auparavant restent dans le working tree
- ce patch n'ajoute aucun fichier fonctionnel supplémentaire

## Conclusion

Le patch textuel minimal est validé. `level7` peut désormais servir de première vraie leçon "ID vs class" sans modifier la mécanique du jeu.
