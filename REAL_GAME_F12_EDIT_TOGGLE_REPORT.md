# REAL_GAME_F12_EDIT_TOGGLE_REPORT

## Véritable élément `Edit` masqué
- L'élément masqué est le conteneur complet `.command-window` du jeu réel.
- Ce conteneur contient le libellé `Fenêtre des commandes HTML`, le textarea `#htmlcommand`, `Créer` et le sac de composants du runtime normal.
- Le toggle ne cible pas seulement le textarea, afin de récupérer réellement l'espace à l'écran.

## Fichiers runtime modifiés
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\input.js`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\css\main.css`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html`

## Lignes modifiées dans `js/input.js`
- `929-948`: ajout de `setEditWindowVisible` et `toggleEditWindowVisible`.
- `951-953`: exposition de crochets runtime `__SMW_setEditWindowVisible`, `__SMW_toggleEditWindowVisible`, `__SMW_isEditWindowVisible` pour le test et la vérification.
- `1003`: initialisation du mode visible au chargement.
- `1022-1029`: écouteur `F12` qui masque ou réaffiche la fenêtre `Edit`.

## Méthode utilisée pour agrandir l'aire de jeu
- La classe `body.edit-hidden` replie la fenêtre entière via:
  - `body.edit-hidden .command-window { display: none !important; }`
  - `.command-window.is-edit-hidden { display: none !important; }`
- Ce masquage retire le conteneur du flux visuel et libère tout l'espace qu'il occupait.

## Comportement sans `debugPreview=1`
- Le comportement est branché dans le runtime réel du jeu, pas dans la POC.
- Le jeu normal charge `game.html` avec le même runtime et garde la fenêtre `Edit` visible au départ.
- Le contenu du textarea est conservé par simple masquage/réaffichage du conteneur, sans rechargement de niveau ni réinitialisation du personnage.
- Les branches F9/F10/F11 restent en place et n'ont pas été modifiées par ce correctif.

## Conservation du texte et de l'état
- Le toggle ne touche pas au contenu du textarea.
- Le niveau courant n'est pas rechargé.
- Le personnage n'est pas réinitialisé.
- Aucun brouillon n'est supprimé.

## Validation F9 / F10
- Audit code: le nouvel `F12` s'ajoute au `keydown` existant sans modifier les branches F9/F10/F11.
- La logique de debug niveau et axes reste intacte dans `js/input.js`.
- Les scripts du runtime réel sont rechargés via cache-buster `20260613rt1` dans `game.html`.

## Validation navigateur
- Les nouvelles URLs de scripts sont bien chargées dans `game.html`:
  - `css/main.css?v=20260613rt1`
  - `js/input.js?v=20260613rt1`
  - `js/game.js?v=20260613rt1`
  - `js/engine.js?v=20260613rt1`
- Le navigateur intégré bloque malheureusement l'injection native de `F12` via `Input.dispatchKeyEvent` avec une erreur d'assertion de traduction.
- Cette limitation empêche une simulation clavier native complète dans cet environnement de test.
- En revanche, le code runtime du toggle est bien présent, et le conteneur cible est bien le vrai `.command-window`.

## Absence d'écriture dans les niveaux
- Aucun fichier `levels/*.html` n'a été modifié ou écrit pour ce correctif.

## État Git final
- Pas de commit.
- Worktree encore sale avec d'autres modifications préexistantes non liées.
- Pour ce correctif, les seuls fichiers touchés sont `js/input.js`, `css/main.css`, `game.html` et ce rapport.
