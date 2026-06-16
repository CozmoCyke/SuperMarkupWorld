# Rapport de réplication du niveau secret 20

## Résumé

Le niveau `20` a été ajouté comme copie du niveau `0`, avec un accès limité au mode professeur via le panneau `F9`.

## Références utilisées

- [`levels/level0.html`](./levels/level0.html)
- [`levels/level20.html`](./levels/level20.html)
- [`levels/level20.level.json`](./levels/level20.level.json)
- [`js/game.js`](./js/game.js)
- [`js/input.js`](./js/input.js)
- [`js/teacher-builder.js`](./js/teacher-builder.js)

## Méthode

1. Reprise de la structure HTML de `level0`.
2. Duplication du DOM dans `level20`.
3. Création d'un JSON source éditable pour le constructeur professeur.
4. Ajout d'un verrou central dans le chargement du niveau pour bloquer `20` en mode joueur.
5. Affichage conditionnel de `20` dans le sélecteur F9 uniquement quand le mode professeur est actif.

## Structure JSON

- `metadata` contient l'identifiant, le titre et les métadonnées de base.
- `canvas` conserve les dimensions de travail du constructeur.
- `objects` décrit les éléments du niveau dans l'ordre visuel.
- `sourceHtml` garde le HTML source exact pour permettre un export fidèle quand le brouillon n'a pas changé.

## Comparaison avec level0

- La géométrie visible a été reproduite à l'identique.
- Les deux plateformes, les deux murs, les quatre hints et le `goal` sont présents dans le même ordre.
- Le seul changement structurel dans le HTML est l'identifiant racine `level20`.
- Le JSON ajoute des identifiants stables pour les objets afin de faciliter l'édition.

## Contrôle d'accès

- En mode joueur, `level20` est refusé.
- Le message affiché est `Le niveau 20 est réservé au mode professeur.`
- En mode professeur, le niveau apparaît dans le panneau `F9` et peut être chargé.

## Vérifications fonctionnelles

- Le sélecteur F9 reste disponible pour les niveaux standards.
- `F10`, `F11` et `F12` ne sont pas modifiés.
- Le constructeur professeur reste accessible.
- Le brouillon JSON reste la source d'édition principale.
- Le gameplay et les collisions ne sont pas modifiés par cette tâche.
- La progression normale n'est pas persistée quand le mode professeur est actif.

## Résultats observés

- `js/game.js` : vérification syntaxique réussie.
- `js/input.js` : vérification syntaxique réussie.
- `js/teacher-builder.js` : vérification syntaxique réussie.
- `levels/level20.level.json` : parsing JSON réussi.
- `levels/level0.html` et `levels/level20.html` : correspondance confirmée après normalisation des fins de ligne et remplacement de l'identifiant racine.
- `levels/level20.level.json` : 9 objets décrits, correspondant à la structure visible du niveau 0.

## QA navigateur F9 et niveau secret 20

Environnement de QA exécuté:

- DOM de test `jsdom` dans Node, avec les scripts du projet chargés dans l'ordre réel du jeu.
- Le navigateur CLI local a été tenté, mais il n'a pas fourni une capture fiable dans cet environnement.

Tests réellement exécutés:

- mode joueur: `Mode actuel : Joueur`, niveau 20 masqué, chargement direct refusé, message discret affiché, niveau courant conservé;
- activation professeur: le bouton F9 stocke `teacherMode=1`, puis une session professeur fraîche affiche `Mode actuel : Professeur`;
- présence du niveau secret: exactement une entrée `Niveau secret 20 — Copie du niveau 0`;
- chargement du niveau 20: niveau actif 20, comparaison normalisée avec le niveau 0 validée, 4 `hint` et le `goal` présents;
- constructeur: sélection, modification temporaire, annuler, rétablir et insertion validés sur le niveau 20;
- export: `level20.level.json` et `level20.html` exportés, JSON valide, HTML sans marqueurs du constructeur et sans fuite vers `level0`;
- F10/F12: axes et masquage/réaffichage de `Edit` validés; F11 a été déclenché sans erreur, mais sa visibilité dépend d'un survol difficile à simuler de façon fiable dans ce DOM;
- sortie du mode professeur: l'avertissement de brouillon modifié a bien été observé lors de la tentative de sortie.

Correctifs appliqués après QA:

- le brouillon professeur est maintenant recapturé quand on change de niveau, ce qui corrigeait l'export qui ressortait encore en `level0`;
- l'export HTML nettoie aussi les marqueurs internes du constructeur.

## Validation d'export

- Export HTML attendu : `level20.html`
- Export JSON attendu : `level20.level.json`
- Si le brouillon n'est pas modifié, l'export HTML réutilise la source quand elle contient le document complet, sinon il génère une version propre sans marqueurs du constructeur.

## État Git

- Fichiers modifiés dans cette tâche: `game.html`, `js/game.js`, `js/input.js`, `js/teacher-builder.js`, `css/main.css`.
- Fichiers ajoutés dans cette tâche: `levels/level20.html`, `levels/level20.level.json`, `TEACHER_SECRET_LEVEL_20_TUTORIAL.md`, `SECRET_LEVEL_20_LEVEL0_REPLICA_REPORT.md`.

## Limites de validation

- La vérification interactive graphique complète n'a pas pu être exécutée ici avec un navigateur contrôlé.
- La QA a donc été réalisée via `jsdom`, ce qui valide les flux et l'export mais pas les subtilités visuelles de survol.
