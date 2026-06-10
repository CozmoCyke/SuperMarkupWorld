# Level Editor Phase 1 Isolated Preview Report

Cette étape ajoute une **preview isolée v0.1** pour la micro-POC du Level Editor, sans aucun branchement au jeu principal.

## 1. Objectif

L’objectif est simple:
- ouvrir le niveau généré par la micro-POC;
- vérifier visuellement le HTML produit;
- vérifier que le CSS produit s’applique;
- rester totalement hors du moteur principal.

## 2. Fichiers ajoutés

- [tools/level-editor-poc/preview.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html)

## 3. Fichiers utilisés par la preview

La preview charge uniquement:
- [tools/level-editor-poc/output/sample_level.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level.html)
- [tools/level-editor-poc/output/sample_level.css](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level.css)

## 4. Ce que fait la preview

- affiche un titre court;
- affiche une mention claire: "Preview isolée - ne touche pas au moteur du jeu";
- charge le HTML généré via `fetch`;
- injecte le contenu du `body` du HTML généré dans la zone de preview;
- applique le CSS généré via un lien local;
- reste simple et autonome.

## 5. Validation prévue

La validation attendue pour cette preview est la suivante:
- le HTML généré est visible;
- le CSS généré est appliqué;
- aucun fichier du moteur principal n’est touché;
- la preview fonctionne indépendamment du jeu.

## 6. Validation réalisée

La preview a été vérifiée localement dans un navigateur Edge lancé sur un serveur local temporaire dédié au dossier POC.

Résultats observés:
- le titre `Preview isolée v0.1` s’affiche;
- la mention `Preview isolée - ne touche pas au moteur du jeu` s’affiche;
- le composant `#platform_main` est présent;
- le composant `#door_main` est présent;
- le personnage `#player_character` est visible;
- le PNJ `#guide_npc` est visible;
- les dialogues et objectifs sont rendus dans la zone de preview;
- le style réel de `#platform_main` est bien appliqué avec `position: absolute`, `left: 48px`, `bottom: 80px`, `width: 220px`, `height: 20px`, `z-index: -1`.

Capture de validation:
- la preview a été observée visuellement avec une capture de rendu montrant la scène, les blocs de dialogue et les composants de niveau dans la zone de preview.

## 7. Isolation du moteur

Cette étape n’a modifié:
- ni `game.js`;
- ni `input.js`;
- ni `game.html`;
- ni `index.html`;
- ni les niveaux existants.

La preview vit uniquement dans:
- `tools/level-editor-poc/`

et se contente de lire les artefacts générés par la micro-POC.

## 8. Validation locale

Procédure locale recommandée:

1. Régénérer la sortie de la micro-POC.
2. Lancer un mini serveur local dédié au dossier `tools/level-editor-poc/`.
3. Ouvrir `tools/level-editor-poc/preview.html`.
4. Vérifier que la scène, les dialogues et les styles sont visibles.

## 9. Ce qui est validé

- La preview peut afficher le niveau généré.
- Le niveau peut être visualisé sans moteur principal.
- Le HTML et le CSS générés restent réutilisables.
- La chaîne Phase 1 continue de rester isolée.

## 10. Ce qui n’est pas encore validé

- Pas de preview intégrée au jeu.
- Pas d’édition visuelle interactive.
- Pas de palette.
- Pas de backpack interactif.
- Pas de passage au runtime principal.

## 11. Recommandation suivante

La prochaine étape prudente serait de conserver cette preview comme outil de contrôle visuel, puis de compléter éventuellement avec:
- une barre d’outils locale;
- un mode d’inspection de structure;
- un petit rapport de capture d’écran ou de QA visuelle;
- sans jamais brancher cela dans `game.html`.

## Conclusion

La Preview isolée v0.1 est un pont utile entre le modèle éditable et le rendu visible, tout en restant strictement séparée du moteur du jeu.
