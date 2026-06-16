# Teacher Builder v1 Interactive QA Report

Date: 2026-06-15

## Scope

Validation du panneau F9 pour activer / quitter le mode professeur, avec réutilisation de `localStorage.teacherMode` et confirmation sur sortie si le brouillon est modifié.

## Implemented UI

- `game.html` affiche maintenant le panneau `F9 — Contrôle du jeu`.
- Le panneau contient :
  - `Mode actuel : Joueur` ou `Mode actuel : Professeur`
  - le sélecteur de niveau existant
  - le bouton `Activer le mode professeur` ou `Quitter le mode professeur`
- Le bouton réutilise la clé `teacherMode` déjà utilisée au démarrage.

## Logic Added

- Activation :
  - `localStorage.setItem("teacherMode", "1")`
  - `location.reload()`
- Désactivation :
  - si le brouillon est sale, confirmation :
    - `Le niveau contient des modifications non sauvegardées. Quitter le mode professeur et les perdre ?`
  - sinon :
    - `localStorage.removeItem("teacherMode")`
    - `location.reload()`
- Le constructeur expose maintenant un indicateur `dirty` via `window.__SMW_teacherHasUnsavedChanges()`.

## Static Checks Performed

- Syntaxe JS validée :
  - `js/teacher-builder.js`
  - `js/input.js`
  - `js/game.js`
- Vérification statique du markup F9 :
  - présence du titre `F9 — Contrôle du jeu`
  - présence de `Mode actuel : Joueur`
  - présence du bouton `Activer le mode professeur`
- Vérification du code :
  - le bouton F9 bascule bien le libellé vers `Quitter le mode professeur` en mode actif
  - la confirmation de sortie utilise bien le drapeau `dirty`

## Interactive QA Status

Je n’ai pas pu exécuter une vraie automatisation navigateur dans cette session, car ni `playwright` ni `jsdom` n’étaient disponibles dans l’environnement Node local.

## Residual Risk

- Le comportement a été vérifié par lecture de code et contrôles syntaxiques, mais pas par clic réel dans un navigateur automatisé.
- Les autres raccourcis F10, F11 et F12 n’ont pas été modifiés hors du chemin F12 qui reste inactif en mode joueur.
