# BACKPACK_TOOLTIP_PRIORITY_PATCH_REPORT

## Résumé
Ce patch corrige la logique de priorité de la tooltip.

Ordre de priorité appliqué :
1. survol d’un bouton d’insertion de propriété -> afficher uniquement cette propriété ;
2. survol d’un composant du monde -> afficher les infos du composant survolé ;
3. survol de `#htmlcommand` ou de la zone de commandes HTML -> afficher les infos du sac à dos si le sac contient un composant ;
4. sinon -> masquer la tooltip ou afficher un message discret selon le contexte.

## Fichiers modifiés
- [js/input.js](C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\input.js)
- [game.html](C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html)
- [index.html](C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\index.html)

## Changements apportés

### Séparation des sources de tooltip
La logique a été séparée en trois sources explicites :
- composant actuellement survolé ;
- sac à dos courant ;
- bouton de propriété survolé.

### Rendu unifié en lignes label + valeur
Le rendu garde la mise en page existante :
- une ligne par information ;
- label à gauche ;
- valeur à droite.

### Boutons du sac
Les boutons du sac portent maintenant un attribut explicite :
- `data-backpack-property`

Cela permet d’identifier rapidement quelle information doit être affichée au survol.

## Vérification runtime
Validation effectuée sur le navigateur réel via Playwright.

### 1. Survol d’un composant du monde
Test fait avec `guy`.

Résultat :
- la tooltip affiche les infos du composant survolé ;
- exemple observé :
  - `ID: guy`
  - `Class: collider`
  - `Tag: DIV`
  - `CSS: #guy`

### 2. Sac rempli puis survol de `#htmlcommand`
Le sac a été rempli avec `#goal`.

Résultat :
- sur la zone HTML, la tooltip affiche les infos du sac ;
- elle n’affiche plus le dernier composant simplement survolé.

Preuve observée dans le DOM :

```html
<div class="mouse-tip-row"><span class="mouse-tip-label">ID:</span><span class="mouse-tip-value">goal</span></div>
<div class="mouse-tip-row"><span class="mouse-tip-label">Class:</span><span class="mouse-tip-value">obstacle goal</span></div>
<div class="mouse-tip-row"><span class="mouse-tip-label">Tag:</span><span class="mouse-tip-value">DIV</span></div>
<div class="mouse-tip-row"><span class="mouse-tip-label">CSS:</span><span class="mouse-tip-value">#goal</span></div>
```

### 3. Survol d’un bouton de propriété
Test fait avec `#backpack-copy-id`.

Résultat :
- la tooltip affiche une seule propriété ;
- exemple observé :
  - `ID: goal`

## Test syntaxique
Commande exécutée :
- `node --check js/input.js`

Résultat :
- OK

## Points de vigilance
- la dernière version chargée dans le navigateur doit bien utiliser le cache-buster mis à jour ;
- les tests sont faits dans le navigateur réel, mais la tooltip reste dépendante du focus et du contexte de hover de l’iframe du jeu.

## Conclusion
La tooltip ne réutilise plus le dernier composant survolé quand la souris est dans la zone HTML.
Elle choisit maintenant correctement entre :
- bouton de propriété ;
- composant du monde ;
- sac à dos dans la zone HTML.
