# DEBUG_F10_F11_MOUSE_TRACKING_CONFLICT_FIX_REPORT

## Cause exacte du blocage
- Le suivi F10 était conditionné par un `else if` dans le handler souris principal de `js/input.js`.
- Quand F11 était actif, le code exécutait seulement le chemin tooltip F11 et sautait la mise à jour F10.
- Le symptôme visible était donc un axe/croix qui restait figé sur l'ancien point tant que F11 était actif.

## Listener fautif
- Listener principal concerné: `$(document).mousemove(function(event) { ... })` dans `js/input.js`.
- Avant correction, le handler faisait:
  - mise à jour F11 si `debugPropertyInspectorEnabled`;
  - `else if` pour F10 si `debugAxesEnabled`.
- Ce partage exclusif empêchait F10 et F11 de coexister.

## Coordonnées utilisées avant / après
- Avant:
  - `event.pageX`
  - `event.pageY`
- Après:
  - `event.clientX` si disponible, sinon `event.pageX`
  - `event.clientY` si disponible, sinon `event.pageY`
- Le calcul F10 est désormais stabilisé sur la fenêtre visuelle:
  - axe X/Y mis à jour depuis les coordonnées viewport;
  - la tooltip F11 lit la même position sans détourner le flux F10.

## Presence de `pointer-events:none`
- La tooltip existante garde `pointer-events: none`.
- L'overlay debug axes est aussi non-interactif.
- Le patch ajoute explicitement:
  - `.debug-axes-overlay * { pointer-events: none; }`
  - `.tooltip { pointer-events: none; }`
- Aucun overlay debug ne devient une cible souris.

## Correction appliquee
- Le handler souris met maintenant a jour F10 en premier, a chaque mouvement, meme si F11 est actif.
- F11 ne fait plus office de branche exclusive.
- La tooltip F11 se contente de lire la cible et d'afficher son contenu.
- Aucun `stopPropagation`, `stopImmediatePropagation` ou `preventDefault` n'a ete ajoute sur les mouvements souris.

## Validation F10 seul
- Audit code: F10 reste branche sur `debugAxesEnabled`.
- Le suivi repose sur une position viewport stable et non sur la cible courante.
- Aucun changement de gameplay ou de niveau.

## Validation F11 seul
- Audit code: F11 reste branche sur `debugPropertyInspectorEnabled`.
- La tooltip reste fonctionnelle et non interactive.
- La logique de lecture du composant survole n'a pas ete modifiee destructivement.

## Validation F10 + F11
- Validation interactive complete limitee par l'in-app browser:
  - les touches de fonction `F10` et `F11` sont bloquees par la traduction `Input.dispatchKeyEvent` dans cet environnement;
  - le blocage est externe au code du jeu.
- Validation code-level:
  - le `mousemove` commun ne fait plus de `else if` exclusif;
  - F10 est mis a jour avant l'affichage F11;
  - les overlays restent non interactifs.

## Fichiers modifies
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\input.js`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\css\main.css`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html`

## Etat Git final
- Pas de commit.
- Worktree encore sale avec d'autres modifications preexistantes non liees.
- Ce correctif reste limite au suivi souris debug et aux styles d'overlay.
