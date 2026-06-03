# Teen Implementation Plan

Date: 2026-06-03
Reference commit: `0f784de Add initial French localization`
Branch: `fr-localization-v0-1`

## Résumé

Le jeu est déjà jouable et sa base pédagogique est bonne pour des adolescents de 15 ans, mais il manque encore de clarté, de feedback et de guidage. Le plan ci-dessous vise à améliorer le jeu par étapes courtes, testables et à faible risque.

Le principe général est simple:

- commencer par les textes les plus sûrs;
- ajouter ensuite des indices progressifs;
- renforcer enfin le feedback d’erreur;
- ne pas toucher à la logique du jeu tant que la couche contenu n’est pas stabilisée.

## Les 10 améliorations les plus importantes

1. Clarifier les consignes les plus ambigües du début.
2. Raccourcir les textes un peu longs.
3. Ajouter un exemple concret pour `px` et `%`.
4. Dire plus explicitement ce qu’apporte `width`.
5. Réduire l’aspect “devinette” du niveau 5.
6. Ajouter un guidage progressif pour le niveau 6.
7. Ajouter un rappel court “HTML structure / CSS appearance”.
8. Ajouter un petit retour après réussite d’un niveau.
9. Rendre les erreurs plus explicites.
10. Ajouter un mini-résumé final des notions apprises.

## Lots d’implémentation

### Lot 1 - Micro-améliorations sûres

Fichiers concernés:

- `levels/level0.html`
- `levels/level1.html`
- `levels/level2.html`
- `levels/level3.html`
- `levels/level4.html`
- `levels/level5.html`
- `levels/level6.html`
- `levels/level7.html`
- `levels/level8.html`
- éventuellement `game.html` pour un ou deux libellés très courts si besoin

Changements proposés:

- reformuler les consignes trop longues;
- clarifier les termes pédagogiques;
- rendre les phrases d’aide plus directes;
- améliorer le niveau 6 en ajoutant une explication plus lisible sur `p` vs `div`;
- garder le même fonctionnement, les mêmes balises, les mêmes `id` et `class`.

Risque:

- faible, car les changements restent textuels;
- le principal point d’attention est la longueur visuelle des phrases.

Méthode de test:

- ouvrir chaque niveau dans le navigateur;
- vérifier la lisibilité des consignes;
- vérifier que les bulles ne débordent pas visiblement;
- vérifier que les accents s’affichent correctement.

Critères de réussite:

- aucune casse visuelle majeure;
- aucune modification de la structure HTML fonctionnelle;
- texte plus clair pour un 15 ans;
- niveau 6 plus compréhensible sans changer la mécanique.

### Lot 2 - Indices progressifs

Fichiers concernés:

- `levels/level0.html` à `levels/level8.html`
- éventuellement `js/game.js` si une logique minimale de progression des hints est nécessaire plus tard

Changements proposés:

- ajouter un premier indice très simple;
- ajouter un deuxième indice un peu plus précis pour les niveaux difficiles;
- garder les réponses indirectes, sans donner le code exact trop vite;
- préparer un système de “pistes” dans l’ordre de compréhension, pas dans l’ordre de solution brute.

Risque:

- faible à moyen si les hints restent textuels;
- moyen si une logique JS supplémentaire devient nécessaire pour des étapes de hints.

Méthode de test:

- tester la lecture des indices dans l’ordre;
- vérifier que le jeu reste jouable si l’élève ferme la bulle après le bon moment;
- tester spécialement les niveaux 3, 5 et 6.

Critères de réussite:

- l’élève comprend mieux quoi essayer ensuite;
- les indices n’annulent pas le plaisir de chercher;
- le niveau 6 reste difficile mais plus juste.

### Lot 3 - Feedback d’erreur

Fichiers concernés:

- `js/engine.js`
- éventuellement `js/input.js`
- éventuellement `game.html` si un petit message statique est suffisant au départ

Changements proposés:

- afficher une explication plus claire quand la réponse est mauvaise;
- distinguer au moins 3 cas utiles:
  - mauvaise structure;
  - mauvaise balise;
  - mauvais attribut ou mauvaise valeur;
- éviter un simple reset silencieux;
- garder le feedback court et lisible.

Risque:

- moyen, car cela peut toucher la logique du jeu;
- il faudra vérifier que le feedback ne casse ni la physique ni la progression.

Méthode de test:

- provoquer volontairement une mauvaise réponse;
- vérifier que le message affiché est compréhensible;
- confirmer que le niveau reste rejouable après l’erreur.

Critères de réussite:

- l’élève sait pourquoi ça n’a pas marché;
- le message aide à corriger plutôt que punir;
- le jeu reste stable.

## Ordre recommandé

1. Lot 1 - Micro-améliorations sûres.
2. Lot 2 - Indices progressifs.
3. Lot 3 - Feedback d’erreur.
4. Ensuite seulement, envisager un résumé final des acquis et un mode spécifique “15 ans”.

## Fichiers à modifier

Priorité haute:

- `levels/level0.html`
- `levels/level3.html`
- `levels/level4.html`
- `levels/level5.html`
- `levels/level6.html`

Priorité moyenne:

- `levels/level1.html`
- `levels/level2.html`
- `levels/level7.html`
- `levels/level8.html`

Priorité technique plus tard:

- `js/engine.js`
- `js/input.js`
- `js/game.js`

## Tests à effectuer

- vérification visuelle de chaque niveau;
- contrôle des accents;
- contrôle de la longueur des bulles;
- contrôle de la lisibilité sur écran standard;
- test des erreurs volontairement provoquées;
- test de progression du niveau 0 au niveau 8.

## Risques

- allongement excessif des textes;
- flou entre amélioration pédagogique et refactorisation;
- ajout de feedback qui perturbe la mécanique;
- fragilité liée aux fichiers anciens HTML Imports;
- risques d’encodage si de nouveaux textes sont ajoutés sans prudence.

## Stratégie de retour arrière

- travailler par petits lots;
- ne modifier qu’un groupe limité de fichiers à la fois;
- conserver un commit par lot;
- en cas de problème visuel, revenir uniquement sur le lot concerné;
- ne jamais mélanger un patch de texte avec une refonte technique.

## Conclusion

Le meilleur chemin est d’abord la clarté, ensuite le guidage, puis le feedback. Pour des adolescents de 15 ans, cela apporte un gain pédagogique fort sans casser la mécanique du jeu.
