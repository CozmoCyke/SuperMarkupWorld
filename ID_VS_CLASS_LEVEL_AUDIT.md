# ID vs Class Level Audit

## Résumé exécutif

Le meilleur candidat existant pour une micro-leçon "ID vs class" est `levels/level7.html`.

Pourquoi ce niveau:

- il contient plusieurs plateformes portant la même classe `levelplatform`;
- il contient un élément distinct `id="friend"` avec la classe `friend`;
- il reste plus lisible et moins punitif que `level8.html`;
- il se situe assez tard dans la progression pour que l'élève ait déjà vu les bases de `div`, `width` et `height`.

Le point important côté moteur est que la validation actuelle ne repose pas sur l'`id` de l'objectif, mais sur sa classe CSS. Donc un futur niveau "ID vs class" doit rester une micro-leçon d'observation et de ciblage CSS, pas une refonte de la validation du jeu.

## 1. Meilleur candidat existant

### Candidat retenu

- `levels/level7.html`

### Pourquoi `level7`

- `level7` montre clairement plusieurs éléments partageant la même classe `levelplatform` (`levels/level7.html:4`, `:9`, `:11`, `:13`, `:15`).
- `level7` contient un élément distinct avec `id="friend"` (`levels/level7.html:7`).
- Le décor est plus simple que `level8`, qui ajoute de la lave et augmente la pression cognitive.
- La scène est donc plus adaptée à une micro-leçon de comparaison entre un objet unique et une famille d'objets.

### Alternative plausible

- `levels/level8.html` fonctionne aussi, mais il est plus chargé visuellement et plus risqué pour une première exposition.

## 2. Structure actuelle de la validation

Le moteur de jeu valide les collisions dans `js/engine.js`.

- `js/engine.js:109-112` déclenche la fin de partie quand l'obstacle a la classe `friend`.
- `js/engine.js:115-121` passe au niveau suivant quand l'obstacle a la classe `goal`.

Conclusion:

- la logique de victoire ne dépend pas de l'`id`;
- elle dépend de la classe CSS contenue dans `className`;
- l'`id` reste utile pour l'identité visuelle et l'inspection, mais pas pour la validation actuelle.

## 3. Présence de répétitions de classes et d'identifiants distincts

### Dans `level7`

- plusieurs éléments ont la même classe `levelplatform`;
- un élément unique porte `id="friend"` et la classe `friend`.

### Dans `level8`

- même structure générale que `level7`;
- plus de plateformes et un danger supplémentaire;
- donc plus de charge cognitive pour une première leçon.

### Remarque technique

Le moteur ne lit pas l'`id` pour décider du succès. Cela signifie qu'une leçon "ID vs class" peut très bien être construite autour de la tooltip et des sélecteurs, mais pas autour d'une validation différente sans changement de logique.

## 4. Vérification de la structure des objectifs

Dans le niveau candidat, la structure d'objectif reste simple:

- une scène de plateformes;
- un objectif final représenté par `friend`;
- des obstacles `levelplatform` répétés;
- une seule notion à enseigner à la fois si on veut garder la clarté.

Pour une micro-leçon, cette structure est suffisante pour faire comprendre:

- `.class` cible une famille d'éléments;
- `#id` cible un élément unique;
- on peut inspecter la scène avec la tooltip avant d'agir.

## 5. Micro-leçon proposée

### Version très courte

1. Observer la tooltip sur différents objets.
2. Repérer qu'un même type d'objet partage la même `class`.
3. Repérer qu'un objet unique a son propre `id`.
4. Tester mentalement ou visuellement la différence entre:
   - `.levelplatform`
   - `#friend`
   - éventuellement `div`

### Intention pédagogique

- Faire comprendre que `#id` pointe vers un objet précis.
- Faire comprendre que `.class` regroupe plusieurs objets.
- Montrer que le tag HTML décrit la nature de l'élément, mais ne suffit pas à lui seul pour distinguer les objets.

### Ton recommandé

- court;
- clair;
- non infantilisant;
- orienté observation et essai.

## 6. Risque de modifier un niveau existant vs créer un niveau séparé

### Modifier un niveau existant

#### Avantages

- plus rapide;
- pas de nouveau niveau à intégrer;
- réutilise une scène déjà riche en répétitions de classes.

#### Risques

- mélange entre l'ancien objectif du niveau et la nouvelle leçon;
- possible confusion si les hints deviennent trop chargés;
- risque de casser l'équilibre de la progression si on surcharge `level7` ou `level8`.

### Créer un niveau séparé expérimental

#### Avantages

- meilleur contrôle pédagogique;
- un seul objectif à la fois;
- facilité de test et de retour arrière;
- pas de risque de dégrader un niveau déjà validé.

#### Risques

- un peu plus de travail d'intégration;
- nécessité d'ajouter le niveau à la chaîne de chargement.

### Recommandation

Créer un niveau séparé expérimental est plus sûr pour une première itération.

Si on veut quand même réutiliser un niveau existant pour une démo rapide, `level7` est le meilleur candidat.

## 7. Proposition de patch minimal futur

Sans le coder ici, le patch minimal devrait:

- conserver la tooltip `Selector Awareness v0.1`;
- ajouter un hint très court dans le niveau choisi;
- rappeler la différence entre `#friend` et `.levelplatform`;
- éviter toute nouvelle mécanique;
- éviter de modifier la validation.

## 8. Conclusion

Pour la prochaine micro-étape, `level7` est le meilleur niveau existant à auditer et éventuellement à réutiliser comme scène d'apprentissage "ID vs class". Cela dit, le choix le plus sûr reste un niveau séparé expérimental pour ne pas contaminer une progression déjà stable.
