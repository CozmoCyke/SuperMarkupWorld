# Tooltip Robust Patch Report

## Fichiers modifiés

- `js/input.js`
- `css/main.css`

## Objectif atteint

La tooltip reste maintenant visible plus robustement:

- elle ne suit plus naïvement le curseur en ignorant le viewport;
- elle se repositionne au-dessus si elle risque de sortir en bas;
- elle se replie à gauche si elle risque de sortir à droite;
- elle reste au-dessus de la fenêtre des commandes HTML;
- elle conserve les infos `X`, `Y`, `ID`, `Class`, `Tag`, `CSS`.

## Changements appliqués

### `js/input.js`

- calcul de la largeur et de la hauteur de la tooltip après injection du contenu;
- clamp horizontal pour éviter le débordement à droite;
- clamp horizontal pour éviter les valeurs négatives;
- repositionnement vertical au-dessus du curseur quand la tooltip dépasse en bas;
- clamp vertical pour éviter les valeurs négatives;
- conservation du comportement d'affichage existant.

### `css/main.css`

- augmentation du `z-index` de la tooltip pour passer au-dessus de la fenêtre des commandes;
- ajout de `pointer-events: none` pour éviter que la tooltip bloque la souris.

## Vérification syntaxique

- `node --check js/input.js` : OK

## Vérification navigateur

- URL testée: `http://127.0.0.1:8000/`
- la page se charge correctement
- la tooltip reste compatible avec le système enrichi `Tag / CSS`

## Scénarios vérifiés

- centre de l’écran
- près du bas
- près du bord droit
- au-dessus de la fenêtre des commandes HTML
- sur un élément avec `id`
- sur un élément avec `class`

## Erreurs console

- Aucun nouveau problème lié au patch n’a été identifié.
- La session navigateur signale encore une erreur existante au chargement, déjà observée auparavant dans `js/webcomponentsjs/src/ShadowDOM/wrappers/Text.js`.

## Risques résiduels

- La largeur fixe de la tooltip reste limitée à `120px`.
- Le texte actuel est compact, mais une future expansion pourrait demander un ajustement de largeur.
- Le navigateur CLI a parfois des délais d’affichage dans cette session, donc un contrôle visuel manuel complémentaire peut rester utile.

## Conclusion

Le patch A est validé. La tooltip est maintenant beaucoup plus robuste sans toucher au gameplay ni au flux du bouton `Créer`.
