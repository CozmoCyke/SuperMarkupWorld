# ID vs Class Level 7 Patch Plan

## Résumé

`levels/level7.html` est le meilleur candidat pour une première micro-leçon "ID vs class".

Le niveau contient déjà:

- plusieurs plateformes partageant la même classe `levelplatform`;
- un élément unique avec `id="friend"` et `class="obstacle friend"`;
- une fin de niveau liée à la rencontre de l'ami;
- une scène assez lisible pour une micro-leçon courte.

La recommandation est de rester sur un patch pédagogique de texte בלבד, sans modifier `js/engine.js`, sans changer la validation, et sans ajouter de nouvelle mécanique.

## Fichiers concernés

### Cible directe

- `levels/level7.html`

### Références techniques qui expliquent le contexte

- `js/input.js` pour la tooltip `Selector Awareness v0.1`
- `js/engine.js` pour la validation actuelle basée sur les classes `friend` et `goal`

## Lignes ou blocs concernés dans `level7.html`

### Bloc principal

- `levels/level7.html:7`
  - `id="friend"` + `class="obstacle friend"`
- `levels/level7.html:9, 11, 13, 15`
  - répétition des plateformes avec la même classe `levelplatform`
- `levels/level7.html:22-24`
  - hint existant, candidat le plus sûr pour une micro-leçon textuelle

### Ce que ces lignes permettent d'enseigner

- `#friend` désigne un élément unique;
- `.levelplatform` désigne une famille d'éléments;
- un sélecteur trop large peut viser plus d'éléments que prévu;
- la tooltip permet d'observer avant d'agir.

## Texte pédagogique proposé

### Principe

Garder un ton court, clair, et orienté expérimentation.

### Proposition de micro-texte

- `Observe l'objet sous le curseur.`
- `Son id vise un seul élément.`
- `Sa class vise une famille d'éléments.`
- `Ici, certaines classes servent aussi au jeu pour reconnaître les objectifs.`

### Version encore plus compacte

- `#id vise un seul objet.`
- `.class vise plusieurs objets.`
- `Observe avant d'agir.`

### Pourquoi ce texte

- il reste compatible avec la tooltip enrichie;
- il explique la différence entre identité et famille;
- il évite d'introduire une mécanique nouvelle;
- il prépare l'élève à comprendre qu'un sélecteur peut avoir des effets plus ou moins larges.

## Version conceptuelle du patch

### Patch envisagé

- conserver la structure de `level7.html`;
- ne pas ajouter de nouveaux éléments fonctionnels;
- remplacer ou compléter le hint existant par un texte plus explicite sur `#id` et `.class`;
- laisser les classes techniques `friend`, `goal`, `levelplatform` intactes.

### Diff conceptuel

- `level7.html:22-24`
  - ancien hint: `Hé ! Voilà mon ami !`
  - nouveau hint proposé: une mini-explication sur `#id` et `.class`, sans révéler de logique de validation

## Risques

- **Risque pédagogique faible à moyen**: si le texte devient trop long, il peut être moins lisible que souhaité.
- **Risque conceptuel moyen**: le niveau utilise déjà des classes qui ont un rôle de gameplay, donc il faut bien distinguer `class` comme concept CSS et `class` comme signal de moteur.
- **Risque visuel faible**: `level7` a une scène déjà assez chargée, mais plus lisible que `level8`.
- **Risque technique faible**: si on reste sur du texte, rien ne devrait casser.

## Ce qui ne sera volontairement pas changé

- `js/engine.js`
- la validation des collisions
- `js/input.js`
- `game.html`
- `css/main.css`
- les autres niveaux
- les classes techniques existantes
- les `id` déjà présents

## Scénario de test navigateur

1. Ouvrir `http://127.0.0.1:8000/`.
2. Aller jusqu'au `level7`.
3. Survoler des plateformes avec la tooltip.
4. Vérifier que la tooltip affiche bien `Tag`, `CSS`, `ID` et `Class`.
5. Vérifier que le hint du niveau explique la différence entre `#id` et `.class`.
6. Vérifier que la rencontre avec `friend` déclenche toujours la fin prévue.
7. Vérifier qu'aucune logique de passage de niveau n'a changé.

## Recommandation finale

### Recommandation

Appliquer le patch, mais seulement comme micro-ajout textuel sur `levels/level7.html`.

### Pourquoi oui

- le niveau est déjà le meilleur terrain pour la démonstration;
- la tooltip enrichie donne maintenant le vocabulaire nécessaire;
- le changement peut rester ultra-local et réversible.

### Pourquoi ne pas aller plus loin tout de suite

- ajouter de nouveaux `id` n'est pas nécessaire;
- toucher à la validation serait trop risqué pour cette étape;
- une vraie séquence "ID vs class" plus forte peut venir ensuite sous forme de niveau dédié.

## Conclusion

Le patch minimal est recommandé si on le limite à une reformulation pédagogique du hint de `level7`. Le niveau peut alors servir de première micro-leçon "ID vs class" sans altérer la mécanique du jeu.
