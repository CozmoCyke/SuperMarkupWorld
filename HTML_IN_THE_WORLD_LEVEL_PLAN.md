# HTML_IN_THE_WORLD_LEVEL_PLAN

## Objectif pédagogique

Créer un niveau expérimental séparé qui montre clairement que :

1. une balise HTML crée un élément visible ;
2. le CSS modifie l’apparence ;
3. `position: absolute` sort l’élément du flux normal ;
4. certaines classes transforment l’élément en objet de jeu ;
5. la tooltip permet d’inspecter `Tag`, `ID`, `Class` et `CSS` ;
6. le live preview montre l’effet immédiatement.

Ce niveau ne doit pas remplacer les niveaux existants. Il doit servir de pont entre HTML visible et objet jouable.

## Idée générale du niveau

Le niveau serait une petite salle de test contrôlée où l’élève observe la différence entre :

- contenu normal ;
- contenu stylé ;
- contenu positionné ;
- objet de jeu ;
- objet soumis aux collisions.

Le thème pourrait être simple et neutre : une petite zone de test, quelques plateformes de base, un objectif visible, et des exemples guidés au fur et à mesure.

## Progression proposée

### Étape 1 - HTML visible

But : comprendre qu’une balise crée déjà quelque chose.

Exemples proposés :

- `<p>SALUT</p>`
- `<h1>TITRE</h1>`
- `<button>OK</button>`

Attendu à l’écran :

- un texte ou un élément visible apparaît immédiatement ;
- la tooltip permet de voir `Tag`.

### Étape 2 - HTML stylé

But : voir l’effet des styles simples.

Exemples proposés :

- `<p style="color:red;">SALUT</p>`
- `<p style="font-size:24px;">SALUT</p>`

Attendu à l’écran :

- le texte change visuellement ;
- la tooltip reste utile pour identifier le type d’élément.

### Étape 3 - Positionnement

But : comprendre que `position: absolute` permet de placer l’élément dans le monde.

Exemples proposés :

- `<p style="position:absolute; left:200px; bottom:100px;">SALUT</p>`
- `<span style="position:absolute; left:300px; bottom:200px;">mot</span>`

Attendu à l’écran :

- l’élément quitte le flux naturel ;
- il se place dans le monde à une position précise ;
- le joueur voit que le HTML peut devenir spatial.

### Étape 4 - Transformation en objet de jeu

But : comprendre que les classes changent la nature de l’élément.

Exemples proposés :

- `<p class="obstacle" style="position:absolute; left:200px; bottom:100px;">STOP</p>`
- `<p class="platform" style="position:absolute; left:200px; bottom:100px;">PLATEFORME</p>`

Attendu à l’écran :

- la classe transforme l’élément en objet de gameplay ;
- la collision peut s’activer ;
- l’animation peut apparaître selon la classe.

### Étape 5 - Inspection et compréhension

But : utiliser la tooltip pour relier ce que l’élève voit à ce que le code fait.

À vérifier :

- `Tag`
- `ID`
- `Class`
- `CSS`

Attendu :

- l’élève comprend qu’un élément peut être à la fois HTML, style et objet de jeu ;
- l’élève voit la différence entre un sélecteur large et un sélecteur précis.

## Exemples de code proposés à l’élève

Exemples simples et progressifs :

```html
<p>SALUT</p>
```

```html
<p style="color:red;">SALUT</p>
```

```html
<p style="position:absolute; left:200px; bottom:100px;">SALUT</p>
```

```html
<p class="obstacle" style="position:absolute; left:200px; bottom:100px;">STOP</p>
```

```html
<p id="hero" class="obstacle" style="position:absolute; left:200px; bottom:100px;">STOP</p>
```

## Comportement attendu à l’écran

- le live preview réagit sans clic supplémentaire ;
- le texte ou l’élément apparaît immédiatement dans le monde ;
- les éléments positionnés ne restent pas dans le flux normal ;
- les éléments avec classes de jeu peuvent interagir avec le moteur ;
- la tooltip aide à comprendre ce que l’élément est réellement devenu.

## Risques techniques

- mélange entre HTML de contenu et HTML de gameplay ;
- collisions déclenchées par des balises inattendues ;
- animations automatiques sur certains types d’éléments ;
- confusion entre comportement visuel et comportement physique ;
- compatibilité avec les niveaux existants si on réutilise trop de logique.

## Risques sécurité

Le mode actuel injecte du vrai HTML, donc il faut rester prudent.

Risques :

- injection de balises actives ;
- attributs dangereux comme `onclick`, `onerror`, `onload` ;
- `iframe` ;
- styles agressifs ;
- liens ou ressources externes ;
- perturbation de l’interface si l’élève teste du HTML libre.

Conclusion sécurité :

- ce niveau doit rester expérimental local tant qu’il n’existe pas de whitelist ou de filtrage.

## Stratégie de test

Tests à prévoir plus tard, quand le patch sera préparé :

1. tester un texte HTML simple ;
2. tester un style inline ;
3. tester le positionnement absolu ;
4. tester une classe de jeu ;
5. tester un `id` ;
6. vérifier la tooltip ;
7. vérifier que le live preview reste fluide ;
8. vérifier qu’aucun niveau existant n’est perturbé.

## Recommandation finale

Recommandation : **créer un niveau séparé expérimental**.

Pourquoi :

- le comportement actuel est déjà riche pédagogiquement ;
- il est trop puissant pour être ajouté discrètement à un niveau existant ;
- il mélange apprentissage HTML, CSS, positionnement et logique de jeu ;
- il mérite un espace dédié où l’élève comprend progressivement ce qu’il fait.

Nom recommandé :

- `HTML dans le monde`

Décision proposée :

- **oui, créer le niveau séparé expérimental**
- puis préparer un patch contrôlé après validation du plan

