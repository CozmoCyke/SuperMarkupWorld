# LEVEL_EDITOR_POC_LEVEL6_MISSING_REAL_COMPONENTS_FIX_REPORT

## 1. Résumé

La Preview POC du vrai `levels/level6.html` a été auditée et corrigée pour mieux couvrir les composants réels du fragment source, y compris les éléments sans `id`.

Le point important confirmé pendant l’audit est le suivant :

- `levels/level6.html` ne contient pas de `wallleft`, `wallright`, `water` ni `deathfield`.
- ces composants ne doivent donc pas être inventés dans le fragment de validation du niveau 6.
- en revanche, la POC a été renforcée pour ne pas dépendre uniquement des `id` et pour rendre visibles les classes de jeu réelles quand elles apparaissent dans d’autres niveaux.

## 2. Audit réel du niveau 6

Lecture directe de `levels/level6.html` :

1. `<div class='obstacle levelplatform' style='width:200px;height:20px;bottom:80px;left:48px'></div>`
2. `<div class='obstacle wall' style='width:200px;height:80px;bottom:0px;left:48px'></div>`
3. `<p class="platform obstacle move-up-down" style="bottom:120px;left:160px"></p>`
4. `<p class="platform obstacle move-up-down-alt" style="bottom:300px;left:380px"></p>`
5. `<div class='obstacle levelplatform' style='z-index:-1;width:30px;height:420px;bottom:0px;left:800px'></div>`
6. `<div id="goal" class="obstacle goal" style="left:860px;bottom:60px;"></div>`
7. `<div class='obstacle levelplatform' style='width:200px;height:20px;bottom:40px;left:800px'></div>`
8. `<div class='obstacle wall' style='width:200px;height:40px;bottom:0px;left:800px'></div>`
9. `<div class='hint'> ... </div>`
10. `<div class='hint'> ... </div>`

Comptage par classe dans le fragment source :

- `.obstacle` : 8
- `.levelplatform` : 3
- `.wall` : 2
- `.wallleft` : 0
- `.wallright` : 0
- `.platform` : 2
- `.move-up-down` : 1
- `.move-up-down-alt` : 1
- `.water` : 0
- `.deathfield` : 0
- `.goal` : 1
- `.hint` : 2

## 3. Cause de la confusion

Les éléments manquants signalés par l’utilisateur ne sont pas dans le fragment `level6.html`.

Ils existent dans le runtime global ou dans d’autres niveaux, mais pas dans le fichier source de ce niveau 6 :

- `wallleft`
- `wallright`
- `water`
- `deathfield`

Donc le bon comportement pour cette validation est :

- ne pas les inventer dans la source level 6 ;
- préserver uniquement les composants réellement présents ;
- fournir des fallbacks locaux dans la POC pour les classes réelles du jeu si elles apparaissent dans d’autres niveaux.

## 4. Correction appliquée

La génération CSS de la POC a été renforcée dans :

- [tools/level-editor-poc/convert_editable_level_to_html.js](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/convert_editable_level_to_html.js)

Ajouts principaux :

- `.levels .obstacle`
- `.levels .wallleft`
- `.levels .wallright`
- `.levels .water`
- `.levels .deathfield`
- `.levels .lava-pillar-left`
- `.levels .lava-pillar-right`

Ces règles sont locales à la preview et n’affectent pas le runtime principal.

## 5. Ce qui est visible dans la Preview

Validation locale sur la Preview isolée :

- les plateformes mouvantes `p.platform` restent visibles et animées ;
- `#goal` reste visible ;
- les `levelplatform` et `wall` du fragment sont visibles ;
- les hints restent visibles ;
- le mode `Real level sample` reste fonctionnel ;
- les onglets `Preview`, `JSON`, `HTML`, `CSS`, `Levels HTML` restent fonctionnels ;
- le bouton `Copier` reste fonctionnel.

## 6. Ce qui n’est pas validé pour level6

Comme ces composants ne sont pas dans `levels/level6.html`, ils ne sont pas validés ici :

- `wallleft`
- `wallright`
- `water`
- `deathfield`

S’ils doivent être testés visuellement, il faut prendre un niveau réel qui les contient effectivement, par exemple un niveau plus tardif.

## 7. Fichiers mis à jour

- [tools/level-editor-poc/convert_editable_level_to_html.js](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/convert_editable_level_to_html.js)
- [tools/level-editor-poc/output/sample_level.css](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level.css)
- [tools/level-editor-poc/output/sample_level.html](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level.html)
- [tools/level-editor-poc/output/sample_level_levels.html](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level_levels.html)
- [tools/level-editor-poc/output/real_level_sample.css](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/real_level_sample.css)
- [tools/level-editor-poc/output/real_level_sample.html](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/real_level_sample.html)
- [tools/level-editor-poc/output/real_level_sample_levels.html](C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/real_level_sample_levels.html)

## 8. État Git final

Le worktree global reste déjà sale avec des changements préexistants hors de cette correction.

Cette correction reste confinée à la POC `tools/level-editor-poc/` et à ce rapport.
