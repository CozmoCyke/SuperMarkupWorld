# QA navigateur F9 et niveau secret 20

## Environnement

- DOM de test `jsdom` dans Node avec chargement manuel des scripts du projet.
- Le navigateur CLI local a été tenté, mais il n'a pas permis une capture fiable dans cet environnement.

## Ce qui a été testé

### Mode joueur

- `F9` affiche `Mode actuel : Joueur`.
- La liste des niveaux contient `0` à `9`.
- Aucune entrée `Niveau secret 20` n'apparaît.
- `debugLoadLevel(20)` est refusé.
- Le niveau courant reste à `0`.
- Le message discret affiché est `Le niveau 20 est réservé au mode professeur.`

### Activation professeur

- Le bouton `Activer le mode professeur` stocke bien `teacherMode=1`.
- Une session fraîche en mode professeur affiche `Mode actuel : Professeur`.

### Niveau secret 20

- Une seule entrée apparaît: `Niveau secret 20 — Copie du niveau 0`.
- Le niveau 20 se charge correctement.
- Le brouillon professeur est bien initialisé pour `level20`.
- Le `goal`, les plateformes, les murs et les `hint` sont présents.
- La comparaison normalisée avec le niveau 0 est conforme.

### Constructeur

- Sélection d'objet validée.
- Modification temporaire de `X` validée.
- Annuler et rétablir validés.
- Insertion temporaire validée.
- Export validé.

### Export

- `level20.level.json` est généré avec le bon identifiant.
- `level20.html` est généré avec `level20`.
- Les marqueurs internes du constructeur sont absents de l'export HTML.

### F10, F11, F12

- `F10` active les axes.
- `F12` masque puis restaure `Edit`.
- `F11` a bien été déclenché sans erreur, mais la visibilité du tooltip dépend d'un survol difficile à simuler de manière fiable dans ce DOM.

### Sortie du mode professeur

- La confirmation de brouillon modifié apparaît bien.
- Le flux de sortie a été vérifié jusqu'au dialogue de confirmation.

## Bug trouvé et corrigé

- Le brouillon professeur était conservé lors du changement de niveau, ce qui faisait ressortir l'export en `level0`.
- Le correctif recapture maintenant le brouillon quand le niveau change.
- L'export HTML a aussi été nettoyé pour retirer les marqueurs internes du constructeur.

## Conclusion

La QA a validé le verrouillage du niveau 20 en mode joueur, l'accès en mode professeur, la cohérence de la copie du niveau 0, le constructeur et l'export du niveau 20.
