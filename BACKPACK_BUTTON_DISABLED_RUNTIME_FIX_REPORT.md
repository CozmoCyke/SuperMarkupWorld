# BACKPACK_BUTTON_DISABLED_RUNTIME_FIX_REPORT

## Résumé
Ce correctif durcit le sac à dos de composant pour que les boutons sans information soient réellement désactivés dans le runtime, et pour qu’un bouton actif insère bien son contenu à la position du curseur.

## Audit runtime

### Fichiers concernés
- `game.html`
- `css/main.css`
- `js/input.js`

### Boutons réels présents dans le DOM
Dans l’iframe du jeu, les vrais boutons visibles sont :
- `#backpack-copy-id`
- `#backpack-copy-class`
- `#backpack-copy-tag`
- `#backpack-copy-css`
- `#backpack-copy-x`
- `#backpack-copy-y`
- `#backpack-copy-xy`

Ils sont tous des éléments `<button type="button">`.

### Vérification du chargement
Le navigateur réel charge bien :
- `http://127.0.0.1:8000/js/input.js?v=20260609rt4`

## Comportement observé en runtime

### Sac vide
Dans l’état vide :
- les boutons ont `disabled === true` ;
- `aria-disabled="true"` ;
- la classe `is-disabled` est présente ;
- ils ne sont pas visibles comme boutons utiles dans l’UI.

### Après capture réelle sur `#goal`
Après avoir activé `F11` puis cliqué réellement sur `#goal` :
- `#backpack-copy-id`, `#backpack-copy-class`, `#backpack-copy-tag`, `#backpack-copy-css` deviennent actifs ;
- `#backpack-copy-x`, `#backpack-copy-y`, `#backpack-copy-xy` restent désactivés ;
- `#component-backpack-status` affiche bien `Sac : #goal`.

Preuve DOM observée :

```json
{
  "id": "backpack-copy-x",
  "disabled": true,
  "ariaDisabled": "true",
  "className": "btn backpack-field is-disabled is-visible"
}
```

et pour un bouton actif :

```json
{
  "id": "backpack-copy-id",
  "disabled": false,
  "ariaDisabled": "false",
  "className": "btn backpack-field is-visible"
}
```

## Correction apportée

### 1. État réel des boutons
La mise à jour de l’état des boutons est centralisée par la logique du sac :
- `disabled` est appliqué réellement ;
- `aria-disabled` est synchronisé ;
- la classe `is-disabled` est ajoutée/retirée.

### 2. Protection des handlers
Chaque handler de bouton vérifie maintenant explicitement :
- `this.disabled`
- l’existence de la donnée correspondante

Donc un bouton désactivé ne peut plus déclencher d’insertion vide.

### 3. Insertion à la position du curseur
Le textarea `#htmlcommand` mémorise la dernière sélection connue via :
- `click`
- `keyup`
- `input`
- `select`
- `focus`
- `mouseup`

Lors du clic sur un bouton actif :
- l’insertion se fait à la position mémorisée ;
- le focus revient sur `#htmlcommand` ;
- l’événement `input` est redéclenché ;
- le live preview repart correctement.

## Preuve d’insertion au curseur
Test runtime effectué :
- textarea rempli avec `<div class='one'></div>`;
- curseur placé au milieu ;
- événement `select` simulé ;
- clic sur `ID`.

Résultat :

```text
<div 
goal
class='one'></div>
```

Ce résultat prouve que l’insertion se fait bien à la position du curseur mémorisée.

## Test syntaxique
Commande exécutée :
- `node --check js/input.js`

Résultat :
- OK

## Risques restants
- si la sélection du textarea n’est jamais mémorisée par l’utilisateur, l’insertion retombe sur la fin du contenu, ce qui reste le fallback prévu ;
- la validation visuelle complète doit encore être faite si besoin dans le navigateur local, mais la preuve DOM confirme déjà l’état réel des boutons.

## Conclusion
Le bug “boutons actifs alors qu’ils n’ont aucune information” n’est plus présent dans le DOM réel observé :
- les boutons sans donnée sont bien `disabled === true` ;
- les boutons avec donnée sont bien actifs ;
- le clic sur un bouton désactivé n’insère rien ;
- le clic sur un bouton actif insère au bon endroit.
