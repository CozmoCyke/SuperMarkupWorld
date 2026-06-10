# Level Editor Phase 1 Preview Copy Button Report

Cette étape ajoute un bouton local `Copier` à la Preview isolée v0.1 du Level Editor POC.

La modification reste confinée à:
- [tools/level-editor-poc/preview.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html)

Le moteur principal n’a pas été touché.

## 1. Objectif

Permettre de copier le contenu de l’onglet actif lorsque celui-ci affiche du code:
- `JSON`
- `HTML`
- `CSS`

Le mode `Preview` reste en lecture visuelle et le bouton `Copier` y est désactivé.

## 2. Fonctionnement

Le bouton `Copier`:
- copie le JSON affiché sur l’onglet `JSON`;
- copie le HTML généré sur l’onglet `HTML`;
- copie le CSS généré sur l’onglet `CSS`;
- reste désactivé sur l’onglet `Preview`.

Feedback affiché:
- `Copié`
- `Rien à copier`
- `Erreur copie`

## 3. Fichiers concernés

### Modifié

- [tools/level-editor-poc/preview.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html)

### Utilisés par la preview

- [tools/level-editor-poc/editable_level_sample.json](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/editable_level_sample.json)
- [tools/level-editor-poc/output/sample_level.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level.html)
- [tools/level-editor-poc/output/sample_level.css](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/output/sample_level.css)

## 4. Validation réalisée

La validation locale a confirmé que:
- l’onglet `JSON` copie bien le JSON source;
- l’onglet `HTML` copie bien le HTML généré;
- l’onglet `CSS` copie bien le CSS généré;
- l’onglet `Preview` désactive le bouton `Copier`;
- le feedback visuel s’affiche correctement;
- aucun fichier du moteur principal n’a été modifié;
- aucun niveau du jeu n’a été modifié.

## 5. Ce qui est validé

- la copie est locale;
- la copie est en lecture seule;
- aucun fichier n’est écrit;
- aucun dépôt de données n’est créé;
- la preview reste totalement isolée dans `tools/level-editor-poc/`.

## 6. Ce qui n’est pas validé

- pas d’édition du code depuis l’interface;
- pas de synchronisation avec le moteur principal;
- pas de palette;
- pas de backpack;
- pas d’export automatique depuis l’UI.

## 7. Recommandation suivante

La suite prudente, si nécessaire, serait d’ajouter un petit bouton `Rafraîchir` local pour recharger les artefacts générés après une nouvelle conversion.

Il ne faut pas encore transformer cette preview en éditeur.

## Conclusion

Le bouton `Copier` améliore la Preview isolée v0.1 de manière utile et sûre.

La chaîne reste entièrement locale, lecture seule, et séparée du moteur du jeu.
