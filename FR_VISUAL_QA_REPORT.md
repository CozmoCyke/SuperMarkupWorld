# FR Visual QA Report

Date: 2026-06-03
Branch: `fr-localization-v0-1`

## Éléments testés

- Page d'accueil sur `http://127.0.0.1:8000/`
- Écran d'introduction et interface principale du jeu
- Bulles d'aide visibles dans le jeu
- Libellés de navigation des bulles
- Message de fin
- Niveaux `level0` à `level8` via inspection des fichiers traduits et contrôle de rendu dans le navigateur
- Niveau 6, avec attention particulière sur la phrase technique autour de `<p>` et `<div>`

## Niveaux vérifiés

- `level0`
- `level1`
- `level2`
- `level3`
- `level4`
- `level5`
- `level6`
- `level7`
- `level8`

## Problèmes trouvés

1. Les fichiers de niveaux gardaient une déclaration d'encodage `iso-8859-1` alors que la traduction française utilise des accents UTF-8.
2. L'outil de clic du navigateur intégré a rencontré une erreur de compatibilité sur cette session (`MouseEvent is not a constructor`), ce qui a limité l'automatisation des transitions de niveaux.

## Corrections effectuées

- Mise à jour de la déclaration d'encodage de tous les fichiers `levels/level0.html` à `levels/level8.html` vers `utf-8`.
- Aucune correction de logique n'a été apportée.
- Aucune modification des `id`, `class`, chemins, scripts ou validations.

## Éléments non corrigés

- La progression complète niveau par niveau n'a pas pu être automatisée par clic dans cette session à cause du problème de l'outil de navigateur, pas à cause du jeu lui-même.
- Les textes de niveaux n'ont pas été réécrits davantage: la version actuelle reste volontairement simple et proche du sens d'origine.

## Résultat du test serveur

- Serveur local actif: `http://127.0.0.1:8000/`
- Réponse HTTP vérifiée: `200 OK`

## Recommandation pour la suite

1. Faire une vérification manuelle rapide dans le navigateur pour valider le passage de niveau réel.
2. Si tout est stable, commencer ensuite une passe de micro-ajustements pédagogiques uniquement sur le texte.
3. Garder la mécanique JavaScript inchangée tant que la traduction n'est pas complètement stabilisée.
