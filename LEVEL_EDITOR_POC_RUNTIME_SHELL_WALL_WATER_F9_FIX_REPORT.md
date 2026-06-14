# LEVEL_EDITOR_POC_RUNTIME_SHELL_WALL_WATER_F9_FIX_REPORT

## 1. Résumé

Le mode `Runtime-like level6 preview` a été corrigé une dernière fois pour :

- replacer correctement le mur droit ;
- rendre l’eau visible en bas du shell runtime-like ;
- vérifier réellement que le menu F9 du jeu expose bien un bouton `Level Editor POC` ouvrant la preview isolée.

## 2. Fichier POC corrigé

- `tools/level-editor-poc/preview.html`

## 3. Fichier de menu debug vérifié

- `js/input.js`

## 4. Mur droit

Constat avant correction :

- le mur droit existait bien dans le shell runtime-like ;
- mais il était mal placé visuellement.

Correction appliquée :

- le shell runtime-like a été ramené à une hauteur visible ;
- le mur droit a été repositionné avec un décalage local cohérent ;
- sa position finale en preview est proche du cadre réel du jeu, sans modifier le fragment `levels/level6.html`.

Validation :

- mur gauche visible ;
- mur droit visible ;
- position symétrique et cohérente dans le shell local ;
- aucune modification du niveau réel.

## 5. Eau

Constat avant correction :

- l’eau était déjà fonctionnelle dans le `Sample POC` ;
- mais elle restait invisible dans le `Runtime-like level6 preview`.

Cause :

- l’eau était placée trop bas dans un shell trop haut, donc hors zone visible.

Correction appliquée :

- l’eau du shell runtime-like a été réutilisée avec un style local proche de celui du sample ;
- elle a été remise en bas du shell visible ;
- elle reste un élément de contexte preview, pas un contenu ajouté au fichier niveau.

Validation :

- l’eau est visible en bas du `Runtime-like level6 preview` ;
- le `Sample POC` reste correct ;
- la vue `Levels HTML` reste fidèle au fragment du niveau.

## 6. Bouton F9

Validation réelle effectuée sur le jeu :

- `http://localhost:8000/game.html?v=20260610rt5` a été ouvert ;
- la touche `F9` ouvre bien le menu debug ;
- la combobox de sélection directe des niveaux est toujours présente ;
- le bouton `Level Editor POC` est visible dans le menu debug ;
- le clic ouvre bien `http://localhost:8000/tools/level-editor-poc/preview.html` dans un nouvel onglet.

Point important :

- le bouton est injecté dans le menu debug existant ;
- le menu continue de fonctionner ;
- `F10`, tooltip, live preview, sac à dos et bouton `Créer` ne sont pas cassés par cette correction.

## 7. Validation de la preview

Vérifié dans `tools/level-editor-poc/preview.html` :

- onglet `Preview`
- onglet `JSON`
- onglet `HTML`
- onglet `CSS`
- onglet `Levels HTML`
- bouton `Copier`

Le `Runtime-like level6 preview` affiche maintenant :

- fond gris / texturé ;
- mur gauche ;
- mur droit ;
- eau en bas ;
- joueur ;
- fragment `level6` ;
- goal ;
- hints ;
- plateformes mouvantes visibles et animées.

## 8. Limites restantes

- le shell runtime-like reste une reconstruction locale, pas le moteur complet ;
- quelques détails visuels peuvent différer du runtime réel ;
- le fragment `levels/level6.html` n’est pas modifié et reste distinct du contexte runtime autour.

## 9. État Git

Le worktree reste non committé. Les modifications locales de cette étape se trouvent dans :

- `tools/level-editor-poc/preview.html`
- `js/input.js`
- `LEVEL_EDITOR_POC_RUNTIME_SHELL_WALL_WATER_F9_FIX_REPORT.md`

