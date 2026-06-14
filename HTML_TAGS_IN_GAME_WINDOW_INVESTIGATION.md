# HTML_TAGS_IN_GAME_WINDOW_INVESTIGATION

## Résumé

Le jeu accepte bien du vrai HTML saisi dans `#htmlcommand`, puis l'injecte directement dans `#sandbox`. Cela veut dire que les balises ne sont pas toutes traitées comme de simples blocs décoratifs.

- certaines balises deviennent des objets de gameplay grâce aux classes ajoutées automatiquement ;
- certaines balises restent du HTML de contenu normal ;
- certaines balises peuvent hériter d'animations CSS et d'un positionnement absolu ;
- le bouton `Créer` et le live preview passent par le même flux d'injection.

## Flux technique actuel

1. L'élève écrit dans `textarea#htmlcommand`.
2. `js/input.js` écoute la saisie avec le live preview et le bouton `#update`.
3. La fonction `applySandboxCommand(text, options)` fait le travail principal.
4. Le texte est injecté dans `#sandbox` avec `$("div#sandbox").html(text)`.
5. Le code ajoute ensuite des classes selon le type de balise enfant :
   - `div` -> `platform obstacle`
   - `a` -> rien
   - `p` -> `platform obstacle move-up-down`
   - `span` -> `platform-no-bottom obstacle`
   - `img` -> rien
6. `Collision.updateObstacles('obstacle')` reconstruit la liste des obstacles.
7. `js/engine.js` lit ensuite les collisions à chaque frame et applique les règles de jeu.

## Fichiers et fonctions concernés

- [`js/input.js`](./js/input.js)
  - `applySandboxCommand(text, options)`
  - `scheduleLivePreview`
  - `$(document).mousemove(...)` pour la tooltip
- [`js/engine.js`](./js/engine.js)
  - `Collision.updateObstacles('obstacle')`
  - logique de victoire, mort, ami, objectif
- [`js/collisions.js`](./js/collisions.js)
  - sélection des obstacles par classe CSS
- [`css/main.css`](./css/main.css)
  - `.platform`
  - `.platform-no-bottom`
  - `.obstacle`
- [`css/animations.css`](./css/animations.css)
  - `.move-up-down`
  - `.move-up-down-alt`
  - `.move-left-right`
- [`css/hazards.css`](./css/hazards.css)
  - `.water`
  - `.lava`
- [`css/actors.css`](./css/actors.css)
  - `#goal`
  - `#friend`

## Comment les balises sont injectées

L'injection se fait via `innerHTML`:

- `$("div#sandbox").html(text)`

Donc le contenu saisi est interprété comme du vrai HTML, pas comme du texte brut.

## Balises testées et comportements observés

### Tableau de comportement

| Balise entrée | Rendu observé | Positionnement | Animation | Collision | Tooltip |
| --- | --- | --- | --- | --- | --- |
| `<p>SALUT</p>` | `<p class="platform obstacle move-up-down" style="display: block;">SALUT</p>` | `position: absolute` | `upAndDown` | oui | `Tag: P`, `Class: platform obstacle move-up-down`, `CSS: .platform` |
| `<h1>TITRE</h1>` | `<h1 style="display: block;">TITRE</h1>` | `position: static` | aucune | non | `Tag: H1`, `CSS: h1` |
| `<span>mot</span>` | `<span class="platform-no-bottom obstacle" style="display: block;">mot</span>` | `position: absolute` | aucune | oui | `Tag: SPAN`, `CSS: .platform-no-bottom` |
| `<p style="position:absolute; left:200px; bottom:100px;">SALUT</p>` | `<p class="platform obstacle move-up-down" style="position: absolute; left: 200px; bottom: 100px; display: block;">SALUT</p>` | `position: absolute` | `upAndDown` | oui | `Tag: P`, `CSS: .platform` |
| `<p class="obstacle" style="position:absolute; left:200px; bottom:100px;">STOP</p>` | `<p class="obstacle platform move-up-down" style="position: absolute; left: 200px; bottom: 100px; display: block;">STOP</p>` | `position: absolute` | `upAndDown` | oui | `Tag: P`, `Class: obstacle platform move-up-down`, `CSS: .obstacle` |
| `<button>OK</button>` | `<button style="display: inline-block;">OK</button>` | `position: static` | aucune | non | `Tag: BUTTON`, `CSS: button` |
| `<p id="hero">SALUT</p>` | `<p id="hero" class="platform obstacle move-up-down" style="display: block;">SALUT</p>` | `position: absolute` | `upAndDown` | oui | `ID: hero`, `CSS: #hero` |
| `<img src="images/player_big.gif" alt="x">` | `<img src="images/player_big.gif" alt="x" style="display: inline;">` | `position: static` | aucune | non | `Tag: IMG`, `CSS: img` |
| `<ul><li>One</li></ul>` | `<ul style="display: block;"><li>One</li></ul>` | `position: static` | aucune | non | `Tag: UL`, `CSS: ul` |
| `<section>Block</section>` | `<section style="display: block;">Block</section>` | `position: static` | aucune | non | `Tag: SECTION`, `CSS: section` |

## Différence entre HTML normal et objet de jeu

Un élément devient un objet de gameplay lorsqu'il récupère la classe `obstacle` et qu'il est donc sélectionné par `Collision.updateObstacles('obstacle')`.

### HTML de contenu normal

- `h1`
- `button`
- `img`
- `ul`
- `section`

Ces balises restent du contenu HTML visible, mais elles ne participent pas aux collisions tant qu'elles n'ont pas la classe `obstacle`.

### HTML transformé en objet de jeu

- `div`
- `p`
- `span`
- tout élément auquel l'élève ajoute lui-même `class="obstacle"`

Ces éléments deviennent des objets de gameplay parce que le code leur ajoute ou conserve des classes reconnues par le moteur.

## Pourquoi `<p>SALUT</p>` semble rester dans le flux naturel

Le `p` n'est pas laissé tel quel.

- le jeu lui ajoute `platform obstacle move-up-down`
- `platform` le passe en `position: absolute`
- `move-up-down` lui donne une animation
- comme le positionnement inline n'est pas forcé pour ce cas, il peut paraître "posé" dans la zone naturelle d'insertion, tout en étant en réalité un objet de jeu

En pratique, on obtient donc un élément qui ressemble à du texte normal, mais qui se comporte comme une plateforme mobile.

## Pourquoi certains éléments héritent d'animations ou de comportements existants

Ce n'est pas l'HTML seul qui crée le comportement, mais les classes ajoutées par le jeu.

- `.platform` -> bloc absolu avec décor de plateforme
- `.platform-no-bottom` -> bloc absolu sans collision basse
- `.move-up-down` -> animation verticale
- `.move-up-down-alt` -> autre animation verticale
- `.water` -> fond eau
- `.lava` -> fond lave
- `.goal` -> objectif de victoire
- `.friend` -> déclenche fin de niveau ou fin d'histoire
- `.obstacle` -> sélection par le système de collision

## Classes de jeu qui changent le comportement

- `obstacle`
- `platform`
- `platform-no-bottom`
- `move-up-down`
- `move-up-down-alt`
- `move-left-right`
- `water`
- `lava`
- `goal`
- `friend`
- `deathfield`

## Sécurité et risques

Le code utilise `innerHTML` directement sur du contenu saisi par l'élève. C'est puissant pour un jeu local, mais dangereux si on l'expose sans garde-fou.

Risques principaux :

- injection de scripts ou de balises actives via HTML libre ;
- attributs dangereux comme `onerror`, `onclick`, `onload` ;
- `iframe` embarqués ;
- `style` agressifs qui cassent l'interface ;
- liens externes ou contenu tiers ;
- déformation de la zone de jeu ou du panneau de commandes ;
- confusion entre contenu pédagogique et objet de gameplay.

## Faut-il une liste blanche ?

Pour une version pédagogique publique, oui, probablement.

Une liste blanche simple permettrait de séparer :

- mode libre local pour l'exploration ;
- mode pédagogique sécurisé pour les élèves.

Sans cela, le jeu reste un bac à sable très ouvert.

## Proposition pédagogique de progression

### Niveau 1

- HTML simple de contenu
- exemple : `p`, `h1`, `button`

### Niveau 2

- style inline et classes CSS
- comprendre ce qui change l'apparence

### Niveau 3

- positionnement
- comprendre `position:absolute`, `left`, `bottom`

### Niveau 4

- classes de jeu
- comprendre `obstacle`, `platform`, `move-up-down`

### Niveau 5

- collision et objectif
- comprendre quand un élément devient gagnant ou dangereux

## Recommandation finale

Recommandation : préparer un niveau séparé, `HTML dans le monde`, plutôt que de modifier tout de suite les niveaux existants.

Pourquoi :

- le comportement actuel est déjà intéressant pédagogiquement ;
- il mélange HTML de contenu et HTML de gameplay ;
- c'est une très bonne base pour une micro-leçon progressive ;
- mais il faut isoler la sécurité et clarifier la règle pour des élèves.

Je recommande donc :

1. garder le comportement actuel comme accident merveilleux local ;
2. documenter clairement la différence entre HTML normal et objet de jeu ;
3. préparer ensuite un niveau expérimental séparé ou un mode sécurisé.

