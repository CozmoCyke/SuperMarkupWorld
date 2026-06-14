# LEVEL_EDITOR_POC_REAL_LEVEL_PREVIEW_VALIDATION_REPORT

## 1. Résumé

La Preview isolée du Level Editor POC a été validée sur un vrai niveau du jeu, sans toucher au runtime principal.

La source `tools/level-editor-poc/real_level_sample.json` génère bien une famille de fichiers isolés, et la Preview peut basculer entre :

- `Sample POC`
- `Real level sample`

Le niveau réel testé est rendu correctement dans la Preview isolée, avec les onglets `Preview`, `JSON`, `HTML`, `CSS` et `Levels HTML` toujours fonctionnels.

## 2. Niveau réel choisi

Niveau choisi : `levels/level6.html`

Raison du choix :

- il contient des plateformes mobiles réelles (`move-up-down` et `move-up-down-alt`);
- il contient un `#goal` réel ;
- il contient des murs et des plateformes fixes ;
- il contient des hints pédagogiques ;
- il permet de valider le point le plus délicat de la Preview POC actuelle, à savoir le rendu des composants animés réels du jeu.

Je n’ai pas choisi `level8.html` pour cette validation car ce niveau met davantage l’accent sur `friend` et `lava`, alors que `level6.html` exerce mieux la partie animation réelle déjà présente dans la Preview.

## 3. Composants présents dans le vrai niveau

Composants réellement présents dans `levels/level6.html` :

- une plateforme fixe `levelplatform`;
- un mur `wall`;
- deux plateformes mobiles `platform move-up-down` et `platform move-up-down-alt`;
- une structure verticale `levelplatform` à droite ;
- un `#goal`;
- une plateforme d’appui finale `levelplatform`;
- un mur final `wall`;
- deux hints.

## 4. Composants visibles correctement dans la Preview

Validation navigateur locale effectuée sur `http://127.0.0.1:8001/tools/level-editor-poc/preview.html` avec la source `Real level sample`.

Résultats observés :

- `#goal` visible ;
- `.levels .levelplatform` visible ;
- `.levels .wall` visible ;
- `.levels .move-up-down` visible et animée ;
- `.levels .move-up-down-alt` visible et animée ;
- `.levels .hint` visible ;
- la preview affiche bien le contenu du vrai niveau 6 ;
- le badge de source indique bien `Real level sample`.

Styles calculés observés dans la Preview :

- `.move-up-down` : `display: block`, `position: absolute`, `animation: upAndDown 4s ease-in-out infinite` ;
- `.move-up-down-alt` : `display: block`, `position: absolute`, `animation: upAndDownAlt 4s ease-in-out infinite` ;
- `#goal` : `display: block`, `position: absolute`, `left: 860px`, `bottom: 60px` ;
- `.wall` : `display: block`, `position: absolute`, fond visible via fallback local.

## 5. Composants absents ou incorrects

Dans ce vrai niveau 6, les composants suivants ne sont pas présents, et c’est normal :

- `friend`;
- `water`;
- `deathfield`;
- `lava-pillar-left`;
- `lava-pillar-right`.

Il n’y a pas eu de divergence visible entre le modèle réel et la Preview isolée sur les éléments effectivement présents dans `level6.html`.

## 6. Différences connues entre runtime réel et Preview isolée

La Preview reste isolée du moteur du jeu, donc :

- elle n’utilise pas `game.html` ;
- elle n’utilise pas `js/input.js` ;
- elle n’utilise pas `js/engine.js` ;
- elle ne charge pas `css/main.css` ;
- elle s’appuie sur des styles fallback locaux pour rendre visibles les composants réels ;
- elle reproduit les animations CSS nécessaires de manière locale dans `tools/level-editor-poc/`.

La Preview est donc fidèle au niveau réel pour cette validation, mais elle reste un environnement de vérification pédagogique, pas le runtime de production.

## 7. Fichiers créés ou mis à jour

Fichiers ajoutés ou mis à jour pour cette validation :

- `tools/level-editor-poc/preview.html`
- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/real_level_sample.json`
- `tools/level-editor-poc/output/real_level_sample.html`
- `tools/level-editor-poc/output/real_level_sample.css`
- `tools/level-editor-poc/output/real_level_sample_levels.html`
- `LEVEL_EDITOR_POC_REAL_LEVEL_PREVIEW_VALIDATION_REPORT.md`

## 8. Vérifications réalisées

Commande de génération :

```powershell
node .\tools\level-editor-poc\convert_editable_level_to_html.js
node .\tools\level-editor-poc\convert_editable_level_to_html.js .\tools\level-editor-poc\real_level_sample.json real_level_sample
```

Validation locale effectuée :

- ouverture de la preview isolée via `http://127.0.0.1:8001/tools/level-editor-poc/preview.html`;
- bascule vers la source `Real level sample`;
- vérification visuelle et DOM des composants du niveau réel ;
- vérification que les onglets `Preview`, `JSON`, `HTML`, `CSS` et `Levels HTML` restent actifs ;
- vérification que le bouton `Copier` fonctionne sur les vues code.

Le bouton `Copier` a renvoyé `Copié` sur la vue `JSON`.

## 9. Recommandations

Prochaine amélioration prudente :

- ajouter un deuxième vrai niveau de validation, par exemple `levels/level8.html`, pour couvrir `friend` et `lava`;
- conserver la séparation stricte entre :
  - sample POC ;
  - vrai niveau de validation ;
  - runtime principal ;
- éviter d’introduire plus de logique d’édition tant que la preview de lecture n’est pas stable sur plusieurs niveaux réels.

## 10. État Git final

Le dépôt contient encore des changements préexistants hors de cette validation.

Les fichiers de cette étape restent confinés à `tools/level-editor-poc/` et à ce rapport.

Le statut Git doit donc être lu comme un worktree déjà sale, avec cette validation ajoutant seulement les fichiers POC réels listés plus haut.
