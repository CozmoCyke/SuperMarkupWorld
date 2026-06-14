# Selector Awareness Audit v0.1

## Résumé exécutif

Le système actuel d'inspection sous le curseur est déjà simple et utile pour apprendre le lien entre HTML, `id` et `class`. Le point d'entrée est clair: `js/input.js` récupère la position de la souris et injecte le texte de la tooltip, tandis que `game.html` fournit seulement le conteneur `.tooltip` et `css/main.css` fixe sa présentation.

Pour une micro-amélioration pédagogique non invasive, le meilleur levier est d'ajouter:

- le `tagName` de l'élément survolé;
- un exemple de sélecteur CSS simple;
- une formulation courte et lisible qui ne modifie pas le gameplay.

Cette amélioration peut rester purement informative et ne pas toucher à la logique de jeu.

## 1. Où l'affichage actuel est construit

### Point d'entrée principal

- `js/input.js:59-69`

Ce bloc écoute `mousemove`, lit `event.target.id` et `event.target.className`, puis injecte le contenu HTML de la tooltip.

### Conteneur visuel

- `game.html:145`

La page contient simplement `<div class="tooltip">Tooltip</div>`. Le texte visible est ensuite remplacé par JavaScript.

### Contraintes de rendu

- `css/main.css:298-313`

La tooltip a une largeur fixe de `120px`, une police réduite et un positionnement fixe. Cela limite un peu la quantité de texte qu'on peut ajouter sans ajuster la mise en page.

## 2. Ce que l'inspecteur affiche aujourd'hui

Le texte actuel affiche:

- les coordonnées `X` et `Y`;
- `ID`;
- `Class`.

Le code n'affiche pas encore:

- le tag HTML (`DIV`, `P`, `SPAN`, etc.);
- un exemple de sélecteur CSS exploitable par l'élève;
- une hiérarchisation pédagogique entre `id`, `class` et tag.

## 3. Peut-on ajouter `tagName` et un exemple de sélecteur CSS?

Oui, le point d'entrée est suffisamment clair.

### `tagName`

`event.target.tagName` est directement disponible dans le handler actuel.

### Sélecteur CSS simple

On peut calculer un exemple très simple à partir des infos déjà lues:

- si l'élément a un `id`, afficher `#monId`;
- sinon, si l'élément a une `class`, afficher `.ma-classe` ou `tag.ma-classe`;
- sinon, afficher juste le tag en minuscule.

### Limite importante

La tooltip est étroite. Il faut donc garder un exemple très court, sinon le texte risque de déborder ou d'être moins lisible. Le patch doit rester compact.

## 4. Proposition de micro-amélioration pédagogique non invasive

### Objectif

Rendre la tooltip plus formatrice pour un élève de 15 ans sans modifier le jeu.

### Formulation proposée

- conserver `X` et `Y`;
- remplacer `ID` / `Class` par des libellés plus pédagogiques si nécessaire;
- ajouter `Tag`;
- ajouter une ligne `Sélecteur CSS` avec un exemple court.

### Exemple de contenu visé

- `Tag: div`
- `ID: goal`
- `Class: obstacle goal`
- `Sélecteur CSS: #goal`

ou, si aucun `id` n'est présent:

- `Sélecteur CSS: .platform`

### Pourquoi c'est utile

- l'élève voit que `id`, `class` et tag sont des infos différentes;
- il comprend qu'un sélecteur peut partir d'un `id`, d'une `class` ou du nom de balise;
- cela renforce le lien entre structure HTML et sélection CSS sans ajouter de mécanique.

## 5. Fichiers concernés

### Fichiers à toucher pour le patch minimal

- `js/input.js` - construire le texte de tooltip avec `tagName` et un exemple de sélecteur.

### Fichiers à surveiller seulement si la tooltip déborde

- `css/main.css` - largeur fixe de `.tooltip`.

### Fichiers à ne pas modifier

- `game.html` - le conteneur existe déjà et n'a pas besoin d'être changé pour un patch minimal.
- `levels/*.html` - aucun niveau ne dépend de cette modification.
- `js/game.js`, `js/engine.js`, `js/collisions.js` - pas concernés par cette micro-évolution.

## 6. Risques

- **Risque visuel faible**: la tooltip est petite, donc il faut éviter les phrases longues.
- **Risque de lisibilité**: `className` peut contenir plusieurs classes; il faut montrer un exemple simple, pas une liste trop longue.
- **Risque de confusion**: si on affiche un sélecteur sans expliquer brièvement la logique, l'élève peut ne pas comprendre pourquoi l'exemple change selon l'élément.
- **Risque fonctionnel très faible**: si on se limite au texte, le gameplay ne change pas.

## 7. Proposition de patch minimal

### Patch 1, très sûr

Dans `js/input.js`, enrichir la tooltip avec:

- le `tagName` de `event.target`;
- un sélecteur CSS simple dérivé de l'élément;
- une mise en forme en lignes courtes.

### Forme recommandée

Construire le texte en gardant le même événement `mousemove`, mais en remplaçant le bloc HTML par une version plus pédagogique et concise.

### Ordre de priorité

1. Ajouter `tagName`.
2. Ajouter un exemple de sélecteur CSS.
3. Vérifier que la tooltip reste lisible à 120px de large.
4. N'élargir `css/main.css` que si la lisibilité est clairement insuffisante.

## 8. Conclusion

Le point d'entrée est clair et localisé. Un patch de sensibilisation aux sélecteurs est faisable sans toucher au moteur ni aux niveaux. La meilleure version v0.1 doit rester une amélioration de la tooltip, pas une refonte de l'inspecteur.
