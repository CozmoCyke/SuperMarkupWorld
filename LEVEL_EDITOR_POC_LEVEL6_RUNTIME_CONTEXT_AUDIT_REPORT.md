# LEVEL_EDITOR_POC_LEVEL6_RUNTIME_CONTEXT_AUDIT_REPORT

## 1. Résumé

Le niveau 6 réel doit être compris en trois couches distinctes :

1. le fragment contenu dans `levels/level6.html` ;
2. le shell runtime réel ajouté par le jeu autour du fragment ;
3. le shell runtime-like local ajouté par la Preview POC pour comparer visuellement le rendu.

La Preview POC ne prétend plus que le fragment seul suffit à reproduire le vrai rendu. Elle affiche désormais un contexte local explicite autour du fragment pour se rapprocher du runtime réel sans modifier le moteur.

## 2. Fragment réel audit

Fichier inspecté :

- `levels/level6.html`

Composants réellement présents dans le fragment :

- `div.obstacle.levelplatform` avec `width:200px;height:20px;bottom:80px;left:48px`
- `div.obstacle.wall` avec `width:200px;height:80px;bottom:0px;left:48px`
- `p.platform.obstacle.move-up-down` avec `bottom:120px;left:160px`
- `p.platform.obstacle.move-up-down-alt` avec `bottom:300px;left:380px`
- `div.obstacle.levelplatform` avec `z-index:-1;width:30px;height:420px;bottom:0px;left:800px`
- `div#goal.obstacle.goal` avec `left:860px;bottom:60px`
- `div.obstacle.levelplatform` avec `width:200px;height:20px;bottom:40px;left:800px`
- `div.obstacle.wall` avec `width:200px;height:40px;bottom:0px;left:800px`
- `div.hint` contenant deux paragraphes de dialogue

Éléments absents du fragment :

- `wallleft`
- `wallright`
- `water`
- `deathfield`
- `guy`
- `speech-bubble`

## 3. Runtime réel autour du fragment

Fichier inspecté :

- `game.html`

Éléments runtime réels observés autour du fragment :

- `div#guy`
- `div#speech-bubble`
- `div.obstacle.wall.wallleft`
- `div.obstacle.wall.wallright`
- `div.obstacle.water.deathfield`

Ce contexte runtime n’appartient pas au fragment `levels/level6.html`, mais au jeu lui-même.

## 4. Styles runtime observés

Fichiers inspectés :

- `css/main.css`
- `css/hazards.css`
- `css/animations.css`

Constats utiles :

- `.platform` et `.platform-no-bottom` sont de vrais composants CSS du jeu.
- `.move-up-down`, `.move-up-down-alt` et `.move-left-right` utilisent des `@keyframes` CSS réels.
- `.water` et `.deathfield` dépendent d’un style global runtime, avec une profondeur visuelle différente du simple fragment.
- `wallleft` et `wallright` appartiennent au shell du runtime, pas au fragment seul.

## 5. Différences source / runtime / preview

Présent dans `levels/level6.html` :

- plateformes fixes
- murs du niveau
- plateformes mobiles
- goal
- hints

Absent du fragment, mais présent dans le runtime du jeu :

- mur gauche global
- mur droit global
- eau / deathfield global
- joueur `#guy`
- bubble de dialogue

Présent dans la POC, mais uniquement comme contexte local de preview :

- shell runtime-like local
- mur gauche local
- mur droit local
- eau locale
- joueur local
- bulle de dialogue locale

Absent de la POC après correction :

- toute tentative de faire croire que `wallleft`, `wallright`, `water`, `guy` ou `speech-bubble` font partie du fragment `levels/level6.html`

## 6. Correction appliquée à la Preview POC

Fichier modifié :

- `tools/level-editor-poc/preview.html`

Comportement de la vue `Runtime-like level6 preview` :

- le fragment réel du niveau 6 est affiché tel qu’il est généré par la POC ;
- un shell runtime local est ajouté autour du fragment ;
- ce shell contient des éléments explicitement marqués comme contexte de preview ;
- la vue `Levels HTML` reste fidèle au format du fragment ;
- la vue `Preview` n’essaie plus de confondre fragment et runtime global.

## 7. Validation

Vérifications effectuées :

- le mode `Sample POC` reste visible et lisible ;
- le mode `Runtime-like level6 preview` affiche un shell local avec fragment ;
- `#level6` et `#goal` sont présents dans la preview runtime-like ;
- `wallleft`, `wallright`, `water`, `guy` et la bulle de dialogue sont visibles dans la preview locale ;
- les onglets `Preview`, `JSON`, `HTML`, `CSS`, `Levels HTML` fonctionnent encore ;
- le bouton `Copier` fonctionne encore sur les vues de code.

## 8. Limites restantes

- La Preview POC reste un environnement local, pas le moteur complet.
- Les animations et couches de rendu du runtime réel peuvent encore différer subtilement.
- Le fragment du niveau 6 ne contient pas à lui seul le décor global du jeu.

## 9. État Git

Le worktree est resté volontairement non committé, avec d’autres modifications préexistantes dans le dépôt.

