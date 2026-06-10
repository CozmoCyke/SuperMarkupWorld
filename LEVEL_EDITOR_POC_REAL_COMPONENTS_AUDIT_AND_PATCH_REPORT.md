# LEVEL_EDITOR_POC_REAL_COMPONENTS_AUDIT_AND_PATCH_REPORT

## 1. Résumé

La micro-POC du Level Editor a été réalignée sur les composants réels de SuperMarkupWorld / IlMondoDelMarkup.

Objectif atteint :

- le modèle JSON n’utilise plus de composants fictifs déconnectés du jeu ;
- le convertisseur génère un HTML/CSS lisible à partir de vrais ids, vraies classes et vraies structures DOM observées dans le jeu ;
- la preview isolée continue de fonctionner hors runtime principal ;
- le moteur du jeu n’a pas été branché ni modifié dans cette étape.

## 2. Fichiers du jeu inspectés

Audit effectué sur les fichiers suivants :

- `game.html`
- `css/main.css`
- `css/actors.css`
- `css/hazards.css`
- `css/animations.css`
- `js/engine.js`
- `js/input.js`
- `levels/level0.html`
- `levels/level1.html`
- `levels/level2.html`
- `levels/level3.html`
- `levels/level4.html`
- `levels/level5.html`
- `levels/level6.html`
- `levels/level7.html`
- `levels/level8.html`
- `levels/level9.html`
- `levels/level_end.html`

## 3. Composants réels trouvés

Composants et sélecteurs réellement présents dans le jeu :

- `#guy`
- `#horizontalCollider`
- `#goal`
- `#friend`
- `#speech-bubble`
- `#story`
- `#endstory`
- `#sandbox`
- `#htmlcommand`
- `.obstacle`
- `.platform`
- `.platform-no-bottom`
- `.levelplatform`
- `.wall`
- `.wallleft`
- `.wallright`
- `.water`
- `.lava`
- `.deathfield`
- `.hint`
- `.move-up-down`
- `.move-up-down-alt`
- `.move-left-right`

Comportements runtime observés :

- `js/engine.js` traite `guy` comme cible de collision.
- `js/engine.js` détecte `obstacle`, `deathfield`, `friend` et `goal`.
- `js/input.js` capture les composants via les sélecteurs réels ci-dessus pour tooltip et backpack.
- `js/input.js` conserve la logique F10/F11 et les exclusions d’interface existantes.

## 4. Composants inventés remplacés

Le modèle initial utilisait des composants fictifs ou trop abstraits, notamment :

- `platform_main`
- `door_main`
- `player_character`
- `guide_npc`
- des blocs de type `level-note` comme représentation principale des dialogues et objectifs

Ils ont été remplacés par des composants réels du jeu :

- `guy`
- `horizontalCollider`
- `speech-bubble`
- `level0`
- `levelplatform-left`
- `wall-left`
- `floating-platform`
- `mid-platform`
- `goal`
- `friend`
- `water-hazard`
- `lava-pillar-left`
- `lava-pillar-right`
- `hint-1`

## 5. Nouvelle structure JSON

Le fichier `tools/level-editor-poc/editable_level_sample.json` utilise maintenant un modèle éditable minimal mais réaliste :

- `metadata`
- `canvas`
- `components`
- `cssRules`
- `dialogues`
- `objectives`
- `validation`
- `backpack`

Points importants :

- `components` est hiérarchique et supporte des enfants réels.
- `cssRules` contient les règles partagées observées dans le jeu.
- les styles de positionnement restent attachés aux composants concernés.
- les dialogues et objectifs restent des données séparées, prêtes pour un export futur.

## 6. Sortie HTML/CSS générée

Fichiers régénérés :

- `tools/level-editor-poc/output/sample_level.html`
- `tools/level-editor-poc/output/sample_level.css`

Ce que la sortie montre :

- des ids et classes réels du jeu ;
- un joueur `#guy` avec `#horizontalCollider` et `#speech-bubble` ;
- un conteneur de niveau `.levels` avec plateformes, murs, objectif, ami, danger et hint ;
- du vrai positionnement CSS avec `position`, `left`, `top` ou `bottom`, `width`, `height`, `z-index`, `transform`/animation quand utile ;
- des commentaires HTML courts pour les dialogues, objectifs et validations.

## 7. Validation Windows/runtime

Validation locale effectuée sous Windows avec le serveur dédié au POC.

Commande utilisée pour le convertisseur :

```powershell
node .\tools\level-editor-poc\convert_editable_level_to_html.js
```

Preview vérifiée dans un navigateur local via :

- `http://127.0.0.1:8001/tools/level-editor-poc/preview.html`

Résultats constatés :

- `Preview`, `JSON`, `HTML`, `CSS` basculent chacun vers leur panneau ;
- `Preview` affiche bien `#guy`, `#goal`, `#friend`, `#hint-1` et `#speech-bubble` ;
- le bouton `Copier` est désactivé sur `Preview` ;
- sur `JSON`, `HTML` et `CSS`, le bouton `Copier` renvoie `Copié` ;
- le presse-papiers contient bien le contenu de l’onglet actif ;
- la preview reste isolée et ne touche pas au moteur principal.

## 8. Limites restantes

Cette étape valide la POC, mais ne remplace pas encore l’éditeur complet.

Non validé à ce stade :

- aucune intégration dans `game.html` ;
- aucun branchement vers `js/engine.js` ou `js/input.js` ;
- aucun éditeur visuel complet ;
- aucune édition directe du JSON depuis l’interface ;
- aucun export/import dans le runtime principal ;
- aucune validation pédagogique interactive dans le moteur.

## 9. État Git final

Éléments apportés par cette étape :

- `tools/level-editor-poc/editable_level_sample.json`
- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/output/sample_level.html`
- `tools/level-editor-poc/output/sample_level.css`
- `LEVEL_EDITOR_POC_REAL_COMPONENTS_AUDIT_AND_PATCH_REPORT.md`

Le worktree reste globalement sale à cause de changements préexistants et indépendants dans d’autres fichiers du projet. Cette étape n’a pas modifié :

- `game.html`
- `js/input.js`
- `js/engine.js`
- `css/main.css`
- les niveaux du jeu
- la preview principale hors dossier POC

