# LEVEL_EDITOR_PHASE_1_LEVELS_HTML_VIEW_REPORT

## 1. Résumé

Une quatrième vue a été ajoutée à la preview isolée du Level Editor POC : `Levels HTML`.

Cette vue affiche une version simplifiée du niveau généré, proche du format réel des fichiers dans `levels/*.html`, sans toucher au runtime principal.

## 2. Fichiers modifiés

Fichiers mis à jour uniquement dans la POC :

- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/preview.html`

Fichier généré ajouté :

- `tools/level-editor-poc/output/sample_level_levels.html`

## 3. Nouvelle vue

L’onglet ajouté s’appelle :

- `Levels HTML`

Cette vue est distincte de la vue `HTML` existante :

- `HTML` reste la version lisible, commentée et enrichie avec `data-*`
- `Levels HTML` est la version runtime simplifiée, plus proche des fichiers de `levels/`

## 4. Format produit

La sortie simplifiée ressemble à un vrai fragment de niveau :

```html
<!doctype html>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<div class='levels' id='level9'>
  <div class='obstacle levelplatform' style='width:200px;height:20px;bottom:80px;left:48px'></div>
  <div class='obstacle wall wallleft' style='width:200px;height:80px;bottom:0px;left:48px'></div>
  <div id="goal" class="obstacle goal" style="right:100px;bottom:100px"></div>
  <div class='hint'>
    <p>Aide-moi à atteindre le portail et à retrouver mon ami !</p>
  </div>
</div>
```

Caractéristiques de cette vue :

- pas de commentaires pédagogiques lourds
- pas d’attributs `data-*`
- id et classes réels du jeu
- styles inline pour le positionnement runtime

## 5. Implémentation

Le convertisseur génère maintenant trois sorties :

- `sample_level.html`
- `sample_level.css`
- `sample_level_levels.html`

La nouvelle génération runtime s’appuie sur :

- le vrai conteneur `.levels`
- les vrais composants du jeu déjà observés
- une sérialisation simplifiée, pensée pour être copiée dans un futur `levels/levelX.html`

## 6. Validation

Validation locale effectuée sous Windows dans la preview isolée.

Commande relancée :

```powershell
node .\tools\level-editor-poc\convert_editable_level_to_html.js
```

Vérifications faites :

- `Preview` fonctionne
- `JSON` fonctionne
- `HTML` fonctionne
- `CSS` fonctionne
- `Levels HTML` fonctionne
- le bouton `Copier` fonctionne sur `Levels HTML`
- la vue isolée reste hors runtime principal

## 7. Limites restantes

Cette étape ajoute seulement une vue de sortie.

Elle ne fait toujours pas :

- d’intégration dans le moteur principal
- de modification de `game.html`
- de modification de `js/input.js`
- de modification de `js/engine.js`
- de modification des vrais niveaux

## 8. État Git final

À la fin de cette étape, les fichiers de la POC sont modifiés ou nouvellement générés, et un nouveau rapport a été ajouté.

Le worktree global du projet reste par ailleurs non propre à cause de changements préexistants hors périmètre de cette demande.

