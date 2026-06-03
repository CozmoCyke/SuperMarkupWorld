# Translation Plan FR

Date of audit: 2026-06-03

## Strategy proposée

La meilleure approche est une traduction progressive et conservatrice:

1. conserver la logique et le comportement actuel;
2. traduire d'abord les textes statiques visibles;
3. isoler ensuite les textes de niveau et le récit;
4. seulement après, envisager une table de chaînes ou une petite couche d'abstraction pour réduire la duplication.

Cette méthode limite le risque de casser le moteur, car le jeu mélange encore texte, logique et structure HTML dans les mêmes fichiers.

## Ordre recommandé

| Ordre | Fichiers | Raison |
|---|---|---|
| 1 | `game.html`, `index.html` | Ce sont les écrans les plus visibles et les plus simples à corriger sans toucher à la mécanique. |
| 2 | `levels/level0.html` à `levels/level8.html` | Les consignes de niveau constituent le cœur pédagogique du jeu. |
| 3 | `js/game.js` | Le récit d'introduction doit être cohérent avec la langue d'interface. |
| 4 | `js/input.js` | Dernier passage sur les libellés mineurs et messages de debug visibles. |
| 5 | `README.md` | Harmonisation documentaire une fois la version jouable validée. |

## Précautions

| Risque | Précaution |
|---|---|
| Casse de la progression | Ne pas modifier `localStorage.level` ni les IDs `level0`...`level8`. |
| Casse des collisions | Ne pas renommer les classes d'obstacles (`obstacle`, `goal`, `friend`, `deathfield`, `platform`, etc.). |
| Casse des imports | Garder les chemins relatifs des HTML Imports et des assets. |
| Texte injecté dynamiquement | Vérifier que les changements de longueur n'altèrent pas la mise en page de `game.html`. |
| Caractères accentués | Tester l'encodage UTF-8 dans les fichiers traduits; conserver les balises et attributs HTML intacts. |

## Méthode recommandée

La meilleure option pour ce projet est une séparation progressive des textes:

| Étape | Action |
|---|---|
| A | Traduire les textes directement dans les fichiers HTML les plus visibles. |
| B | Déplacer les récits et consignes vers une table de chaînes locale si la duplication devient gênante. |
| C | Centraliser les labels UI les plus petits si plusieurs écrans réutilisent les mêmes libellés. |

## Points à vérifier pendant la traduction

- Conserver les balises `<span class='blue'>` et autres éléments de style intégrés dans les titres.
- Préserver les classes utilisées par le moteur et les sélecteurs CSS/JS.
- Tester chaque niveau après traduction pour valider l'affichage des hints et la progression.
- Vérifier le rendu du texte long, surtout dans la boîte d'histoire et le panneau d'aide.

## Conclusion

Pour ce projet, une traduction directe des textes visibles est la voie la plus sûre au départ, puis une extraction vers une table de chaînes peut être introduite uniquement si elle apporte un gain réel de maintenance.
