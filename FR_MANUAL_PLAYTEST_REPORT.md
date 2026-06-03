# FR Manual Playtest Report

Date: 2026-06-03
Branch: `fr-localization-v0-1`

## Navigateur utilisé

- Codex In-app Browser

## Tests réalisés

- Page d'accueil sur `http://127.0.0.1:8000/`
- Ouverture directe de `game.html`
- Vérification visuelle de l'introduction
- Vérification visuelle des niveaux `level0` à `level8`
- Contrôle particulier du niveau 6

## Niveaux réellement testés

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

1. Les accents des niveaux apparaissaient mal dans la lecture directe du navigateur.
2. La progression interactive par clic n'a pas pu être rejouée de façon fiable dans cette session à cause d'une limitation du navigateur intégré.

## Corrections faites

- Conversion des textes des niveaux en entités HTML pour stabiliser l'affichage des accents.
- Aucune modification de la logique JavaScript.
- Aucune modification des `id`, `class` ou chemins.

## Points restant à vérifier

- Parcours interactif complet de `level0` à `level8` dans un navigateur Windows classique.
- Validation finale du passage de niveau par clic en conditions normales d'utilisation.

## Conclusion

- Version française visuellement lisible et stabilisée.
- Jouable au sens de l'affichage et de la lecture des consignes.
- La progression interactive mérite encore une vérification manuelle hors de l'environnement de test automatisé de cette session.
