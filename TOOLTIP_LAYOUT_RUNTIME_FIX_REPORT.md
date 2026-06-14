# TOOLTIP_LAYOUT_RUNTIME_FIX_REPORT

## Ce qui a été corrigé

- La tooltip souris n'est plus un bloc texte brut.
- `js/input.js` construit maintenant une suite de lignes `label + valeur` :
  - `X:`
  - `Y:`
  - `ID:`
  - `Class:`
  - `Tag:`
  - `CSS:`
- `css/main.css` a été ajusté pour afficher la tooltip comme une petite grille à deux colonnes, avec :
  - labels alignés à droite ;
  - valeurs alignées à gauche ;
  - largeur minimale augmentée ;
  - `CSS:` conservé sur une seule ligne avec sa valeur.

## Fichiers modifiés

- [`js/input.js`](./js/input.js)
- [`css/main.css`](./css/main.css)

## Preuve runtime

- Test browser réalisé avec Chrome headless sur le runtime local.
- Capture produite :
  - [tooltip-layout-runtime-3.png](./.playwright-cli/tooltip-layout-runtime-3.png)
- Cette capture montre :
  - `X:` sur sa propre ligne ;
  - `Y:` sur la ligne suivante ;
  - une tooltip plus large qu'avant ;
  - la structure en lignes labels/valeurs.

## Validation syntaxique

- `node --check js/input.js` OK

## Vérification navigateur

- Le rendu a été vérifié dans un navigateur Chrome réel en mode headless sur la page locale.
- La tooltip a été déclenchée via un runtime de test temporaire pour observer le vrai HTML généré.
- Le test `dump-dom` a remonté une assertion historique dans la pile webcomponents pendant l'expérience de probe, mais la capture visuelle a bien montré la tooltip rendue avec la nouvelle structure.

## Points observés

- `X:` et `Y:` ne sont plus fusionnés dans une même ligne.
- La tooltip est plus large et reste lisible.
- Le style `label droite / valeur gauche` est maintenant en place.

## Limites

- Le probe DOM a rencontré une assertion historique pendant la phase de dump, donc la capture visuelle a servi de preuve principale.
- Je n'ai pas modifié le gameplay, les niveaux, ni la logique live preview.

## État Git

- Le worktree reste non committé.
- D'autres modifications et rapports déjà présents dans le dépôt restent inchangés.

## Suite recommandée

- Faire un contrôle manuel rapide dans le navigateur normal sur `http://127.0.0.1:8000/` pour confirmer que la présentation reste propre hors headless.

