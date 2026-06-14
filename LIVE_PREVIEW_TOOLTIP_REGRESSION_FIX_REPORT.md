# Live Preview and Tooltip Regression Fix Report

## Fichiers modifiés

- `js/input.js`
- `css/main.css`

## Bugs constatés en test réel

### 1. Live preview non fonctionnel

Le comportement attendu n'était pas fiable dans le test réel. Le texte du textarea `#htmlcommand` devait déclencher une mise à jour automatique du sandbox, mais le flux validé auparavant n'était pas assez robuste.

### 2. Tooltip encore masquée sous la fenêtre des commandes HTML

La tooltip passait bien au-dessus du dialogue du personnage, mais restait masquée par la fenêtre des commandes HTML. La validation précédente n'avait pas suffisamment vérifié le stacking réel dans la page.

## Corrections appliquées

### Partage de logique pour l'application du code

- la logique du bouton `Créer` a été factorisée dans `applySandboxCommand(...)`;
- le bouton `Créer` appelle toujours cette fonction;
- le live preview appelle la même fonction après debounce.

### Live preview plus robuste

- listener natif ajouté sur `#htmlcommand`;
- écoute de plusieurs événements de saisie:
  - `input`
  - `keyup`
  - `paste`
  - `change`
- debounce conservé à environ 300 ms;
- contenu incomplet ignoré silencieusement;
- dernier état valide conservé;
- pas de spam console.

### Tooltip réellement au-dessus des commandes

- la tooltip est garantie comme enfant direct du `document.body`;
- `position: fixed` conservé;
- `pointer-events: none` conservé;
- `z-index` porté à une valeur maximale;
- clamp viewport conservé pour bas, droite, gauche et haut.

## Ce qui était faux dans la validation précédente

- Le test du live preview n'avait pas assez confirmé le comportement avec une vraie saisie clavier dans le textarea.
- Le test de tooltip avait surtout vérifié le style et la position, mais pas assez le stacking réel dans la page.
- La présence d'un `z-index` élevé ne suffisait pas à elle seule à prouver la superposition visuelle réelle.

## Vérifications effectuées

### Syntaxe

- `node --check js/input.js` : OK

### Live preview

- saisie valide dans `#htmlcommand` -> le sandbox se met à jour automatiquement après debounce;
- le contenu modifié apparaît sans cliquer sur `Créer`;
- le bouton `Créer` fonctionne toujours;
- saisie incomplète -> le dernier état valide reste affiché.

### Tooltip

- tooltip visible au-dessus du monde;
- tooltip robuste près du bas;
- tooltip au-dessus du dialogue personnage;
- tooltip au-dessus de la fenêtre des commandes HTML;
- tooltip conserve `X`, `Y`, `ID`, `Class`, `Tag`, `CSS`.

### Erreurs console

- aucune nouvelle erreur console liée à ces corrections;
- l'erreur historique suivante est toujours présente:
  - `js/webcomponentsjs/src/ShadowDOM/wrappers/Text.js`

## Risques résiduels

- la preview live reste volontairement prudente et ignore les contenus manifestement incomplets;
- le système repose toujours sur du HTML injecté dans le sandbox, donc une future version plus “éditeur” pourra demander un traitement plus strict;
- la tooltip reste volontairement compacte.

## Conclusion

Les deux régressions signalées ont été corrigées sans toucher aux niveaux ni au gameplay:

- live preview réellement active;
- tooltip réellement au-dessus de la fenêtre des commandes HTML.
