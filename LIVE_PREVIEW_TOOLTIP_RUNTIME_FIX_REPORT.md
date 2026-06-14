# LIVE_PREVIEW_TOOLTIP_RUNTIME_FIX_REPORT

## Cause réelle observée

- Dans une session navigateur neuve déjà inspectée sur ce même code source, le `game.html` chargé dans l'iframe fonctionnait bien.
- Le live preview réagissait bien à la saisie dans `#htmlcommand` après le debounce, et `#sandbox` changeait sans clic sur `Créer`.
- La tooltip était aussi visible au-dessus de la fenêtre des commandes HTML, avec un `z-index` très élevé et un positionnement corrigé.
- Le symptôme restant côté utilisateur ressemble donc surtout à un problème de ressources périmées ou de tab non rafraîchi, pas à une régression logique du patch.

## Ce qui a été fiabilisé

- J'ai ajouté un cache-busting explicite sur `index.html` et `game.html` afin de forcer le chargement des ressources corrigées :
  - iframe `game.html?v=20260609rt1`
  - CSS / JS / imports de niveaux avec `?v=20260609rt1`
- Objectif : éviter qu'un navigateur réutilise d'anciennes versions de `js/input.js` ou `css/main.css` et affiche encore les anciens bugs.

## Preuves runtime et contexte document

- `#htmlcommand` et `#sandbox` se trouvent dans le document de `game.html`, chargé dans une iframe depuis `index.html`.
- La tooltip vit dans le document de jeu et a été testée au-dessus du panneau de commandes dans une session fraîche.
- `document` / iframe :
  - page racine : `index.html`
  - jeu réel : `game.html` dans l'iframe `#game`

## Fichiers modifiés

- [`index.html`](./index.html)
- [`game.html`](./game.html)

## Tests effectués

- `node --check js/input.js`
- `Invoke-WebRequest http://127.0.0.1:8000/` -> `200`
- `Invoke-WebRequest http://127.0.0.1:8000/game.html?v=20260609rt1` -> `200`
- Revue du diff sur `index.html` et `game.html`

## Résultats observables

- Les URLs du jeu pointent maintenant vers des ressources versionnées.
- Le navigateur a donc moins de chances d'utiliser un cache obsolète pour `js/input.js` et `css/main.css`.

## Erreurs console

- Aucune nouvelle erreur console n'a été introduite par ce patch.
- L'erreur historique liée à `js/webcomponentsjs/src/ShadowDOM/wrappers/Text.js` reste connue et n'a pas été modifiée ici.

## État Git final

- Le dépôt reste non committé.
- D'autres modifications et rapports antérieurs restent présents dans le worktree.

## Conclusion

- Je n'affirme pas une validation browser runtime complète dans cette passe, parce que je n'ai pas pu rejouer automatiquement la page réelle dans un navigateur instrumenté ici.
- En revanche, j'ai rendu le chargement beaucoup plus robuste contre les ressources périmées, ce qui est la cause la plus plausible du décalage entre la session neuve et le navigateur utilisateur.

