# Structure Audit

Date of audit: 2026-06-03

## Architecture générale

Le projet est un jeu HTML autonome composé d'un `index.html` de façade, d'un `game.html` qui porte le moteur du jeu, de niveaux chargés par HTML Imports, et de ressources locales (CSS, JS, images, sons, police).

La chaîne de chargement est la suivante :

1. `index.html` affiche le titre, le panneau d'aide et charge `game.html` dans un `iframe`.
2. `game.html` charge les CSS, les imports HTML des niveaux (`levels/level0.html` à `levels/level8.html`), les bibliothèques JS, puis les scripts du jeu.
3. Le script inline de `game.html` initialise les variables globales et le récit d'introduction.
4. `js/game.js` lit `localStorage.level`, injecte le niveau courant depuis l'import HTML correspondant, et affiche les bulles d'aide.
5. `js/input.js` lit la zone de texte HTML, injecte le code dans `#sandbox` et transforme les nouveaux éléments en obstacles jouables.
6. `js/engine.js` applique la physique, gère les collisions, le passage de niveau, la victoire finale et le bouton de remise à zéro.

## Rôle des dossiers

| Dossier | Rôle |
|---|---|
| `css/` | Feuilles de style du shell, du moteur de jeu, des acteurs, des hazards, des animations et de la page d'accueil. |
| `js/` | Moteur du jeu, gestion de la saisie, détection des collisions et bibliothèques JS embarquées. |
| `levels/` | Niveaux HTML importés; chaque fichier contient le décor, les obstacles, l'objectif et les hints. |
| `images/` | Sprites, textures, icônes et illustrations UI. |
| `_sounds/` | Sons d'action et musique de fond. |
| `font/` | Police bitmap/TTF locale utilisée par le thème visuel. |
| `gallery/` | Images de galerie/aperçu pour le site. |

## Rôle des fichiers principaux

| Fichier | Rôle |
|---|---|
| `index.html` | Page d'accueil avec `iframe` vers le jeu et panneau de texte d'introduction. |
| `game.html` | Surface de jeu, imports des niveaux, textes du récit, interface de saisie HTML, fin de partie. |
| `js/game.js` | Charge le niveau courant, affiche les bulles d'aide, lance l'histoire au premier niveau. |
| `js/engine.js` | Boucle de jeu, gravité, mouvement, collisions, progression de niveau, victoire finale. |
| `js/input.js` | Envoie le HTML saisi vers le sandbox, ajoute les classes de jeu aux éléments créés, gère reset/musique/tooltip. |
| `js/collisions.js` | Service de collision rectangulaire réutilisé par le moteur. |
| `levels/level0.html` ... `levels/level8.html` | Définition des niveaux et de leurs consignes textuelles. |
| `css/main.css` | Styles principaux du gameplay. |
| `css/website.css` | Styles du panneau d'accueil et de la page externe. |
| `css/actors.css` | Styles des personnages et des entités interactives. |
| `css/hazards.css` | Styles des zones dangereuses comme la lave et l'eau. |
| `css/animations.css` | Animations visuelles du jeu. |

## Points d'entrée et chargement

| Étape | Détail |
|---|---|
| Entrée principale | `index.html` |
| Entrée du jeu | `game.html` |
| Polyfill utilisé | `js/webcomponentsjs/webcomponents.js` pour les HTML Imports |
| Bibliothèque DOM principale | `js/jquery-1.12.0.min.js` |
| Collision helper | `js/jquery-collision.min.js` + `js/collisions.js` |
| Watcher d'état | `js/watchjs/src/watch.min.js` |
| Ordre des scripts | `collisions.js` puis `input.js`, `game.js`, `engine.js` |

## Remarques d'architecture

- Le jeu repose encore sur des HTML Imports et sur un polyfill WebComponents ancien.
- La logique et le texte sont mélangés à plusieurs endroits, notamment dans `game.html`, les niveaux, et la zone d'histoire.
- La progression est pilotée par `localStorage.level`, ce qui facilite la reprise de session mais impose de conserver la compatibilité des clés de stockage.
