# Live CSS and Tooltip Audit

## Résumé exécutif

Deux sujets distincts sont en jeu:

1. le flux actuel du bouton `Créer`, qui applique le contenu saisi dans `#htmlcommand` au sandbox;
2. la tooltip `X / Y / ID / Class / Tag / CSS`, qui suit la souris mais a des limites de positionnement et de superposition.

Le code actuel permet déjà une bonne base pour aller vers une logique plus immédiate à la Bret Victor, mais il faut séparer proprement:

- **Patch A**: rendre la tooltip robuste;
- **Patch B**: ajouter une prévisualisation CSS/HTML live avec délai et gestion douce des erreurs.

Le point important est que le jeu n’a pas aujourd’hui un éditeur CSS pur: la zone d’édition contient du HTML avec styles inline, qui est injecté dans `#sandbox`.

## Fichiers concernés

- `js/input.js`
- `js/engine.js`
- `game.html`
- `css/main.css`

Fichiers de contexte à connaître, mais non concernés par les patchs proposés:

- `js/collisions.js`
- `js/game.js`

## 1. Flux actuel du bouton `Créer`

### Où le flux démarre

- `game.html:110-115`
  - la zone de commande HTML;
  - le textarea `#htmlcommand`;
  - le bouton `#update` libellé `Créer`.

### Où le texte est lu et appliqué

- `js/input.js:19-34`

Flux actuel:

1. clic sur `#update`;
2. lecture du contenu de `textarea#htmlcommand`;
3. injection du texte dans `div#sandbox` via `.html(text)`;
4. ajout de classes de gameplay selon le type d'enfant créé:
   - `div` -> `platform obstacle`
   - `p` -> `platform obstacle move-up-down`
   - `span` -> `platform-no-bottom obstacle`
   - `a` et `img` -> pas de classe ajoutée
5. fade-in des éléments créés;
6. `Collision.updateObstacles('obstacle')`.

### Ce que cela signifie pédagogiquement

- l’élève voit l’effet seulement après action explicite;
- le système actuel est donc encore “soumission → résultat”, pas “édition → effet immédiat”.

## 2. Où le contenu est lu, validé et appliqué

### Lecture

- `js/input.js:19-22`

### Application visuelle

- `js/input.js:22-34`

### Validation technique indirecte

- `js/collisions.js`
- `js/engine.js`

Le code de validation de progression ne valide pas le texte saisi comme une réponse de syntaxe. Il s’appuie sur la collision et sur les classes des éléments produits dans `#sandbox`.

### Point important

Il n’existe pas encore de vrai validateur “CSS syntaxique” séparé:

- le contenu est injecté tel quel;
- le navigateur essaie d’interpréter le HTML généré;
- ensuite le jeu applique ses classes propres aux éléments créés.

## 3. Audit tooltip

### Où la tooltip est positionnée et remplie

- `js/input.js:59-80`

### État actuel

- la tooltip suit `mousemove`;
- elle lit `event.target.id` et `event.target.className`;
- elle affiche maintenant aussi `tagName` et un sélecteur CSS simple;
- elle est placée avec:
  - `left: event.pageX + 10`
  - `top: event.pageY + 10`

### Style de la tooltip

- `css/main.css:298-313`

Contraintes:

- largeur fixe de `120px`;
- `position: fixed`;
- `z-index: 10`;
- `display: none` au départ.

## 4. Cause probable du bug près du bas de l’écran

Cause la plus probable:

- la tooltip est toujours placée sous le curseur;
- il n’y a aucun clamp vertical;
- quand le curseur est proche du bas, la tooltip sort du viewport;
- `overflow:hidden` sur `html, body` accentue la sensation de coupe visuelle.

Conclusion:

- le bug n’a pas l’air lié au gameplay;
- il vient surtout du calcul de position de la tooltip.

## 5. Cause probable du bug au-dessus de la fenêtre des commandes HTML

Cause la plus probable:

- `.command-window` a `z-index: 99` (`css/main.css:131-157`);
- `.tooltip` a `z-index: 10` (`css/main.css:298-313`);
- la tooltip peut donc se retrouver visuellement sous la fenêtre de commandes;
- elle continue probablement d’exister, mais elle est masquée par la superposition.

### Point secondaire à vérifier

- il n’y a pas d’indice fort d’un problème `pointer-events`;
- le facteur dominant semble être le `z-index` et la géométrie de la fenêtre.

## 6. Live CSS preview: faisabilité et risques

### Faisabilité

Oui, le point d’entrée est clair:

- `js/input.js:19-34` contient déjà la mécanique d’application du contenu;
- on peut donc extraire cette logique dans une fonction réutilisable;
- puis déclencher cette fonction sur `input` avec un délai.

### Risques d’une évaluation continue

- appliquer du contenu à chaque frappe peut produire du HTML partiellement formé;
- le navigateur peut corriger ou reparser le DOM de façon surprenante;
- le moteur peut se retrouver à recalculer les collisions trop souvent;
- des saisies incomplètes peuvent faire clignoter l’écran ou casser la lisibilité.

### Stratégie de debounce recommandée

- attendre environ `250` à `400 ms` après la dernière frappe;
- n’appliquer la prévisualisation qu’après cette pause;
- conserver le bouton `Créer` comme fallback manuel;
- si le contenu est manifestement incomplet, ne rien casser et attendre la prochaine frappe.

### Gestion douce des erreurs de contenu incomplet

Le meilleur comportement est probablement:

- ne pas afficher d’erreur agressive pendant la frappe;
- si l’analyse échoue, garder l’état précédent;
- n’appliquer que lorsque le contenu devient interprétable;
- si besoin, afficher une aide discrète, pas un message bloquant.

## 7. Plan de patch minimal recommandé

### Patch A: tooltip robuste

Fichiers:

- `js/input.js`
- éventuellement `css/main.css` si la largeur ou le `z-index` doivent être ajustés

Contenu du patch:

- clamp de la position de la tooltip pour éviter le bord inférieur;
- repositionnement au-dessus du curseur quand on approche du bas;
- éventuellement décalage à gauche si on approche du bord droit;
- hausse du `z-index` pour rester au-dessus de `.command-window`;
- éventuellement réduction / compactage du texte si la largeur de `120px` devient trop faible.

Critère de réussite:

- la tooltip reste visible dans les coins et près du bas;
- elle reste lisible par-dessus la fenêtre de commandes;
- le gameplay n’est pas modifié.

### Patch B: live CSS preview

Fichiers:

- `js/input.js`
- éventuellement `game.html` ou `css/main.css` seulement si l’UX doit être clarifiée

Contenu du patch:

- extraire la logique actuelle du bouton `Créer` dans une fonction réutilisable;
- ajouter un écouteur `input` sur `#htmlcommand`;
- debouncer l’application de `#sandbox`;
- garder `#update` comme fallback manuel;
- si besoin, limiter l’update quand le texte est vide ou encore clairement incomplet.

Critère de réussite:

- l’élève voit l’effet presque immédiatement;
- le bouton manuel reste fonctionnel;
- la saisie ne crée pas de cascade d’erreurs visibles.

## 8. Scénarios de test navigateur

### Pour Patch A

1. Ouvrir le jeu.
2. Déplacer la souris vers le bas de l’écran.
3. Vérifier que la tooltip reste visible.
4. Déplacer la souris au-dessus de la fenêtre des commandes HTML.
5. Vérifier que la tooltip reste lisible et au premier plan.
6. Vérifier que `Tag` et `CSS` restent affichés.

### Pour Patch B

1. Ouvrir le jeu.
2. Taper progressivement une commande HTML dans `#htmlcommand`.
3. Vérifier que l’effet apparaît après une petite pause.
4. Vérifier que le bouton `Créer` continue de fonctionner.
5. Taper une saisie incomplète.
6. Vérifier que le jeu n’explose pas et reste stable.

## 9. Recommandation finale

### Ordre recommandé

1. **Patch A**: tooltip robuste.
2. **Patch B**: live CSS preview avec debounce.

### Pourquoi cet ordre

- la tooltip est plus petite, plus localisée et plus sûre;
- la prévisualisation live touche à davantage de flux d’exécution;
- en la gardant pour second, on réduit le risque de casser la sensation de jeu.

## Conclusion

Le cœur du système est prêt pour une évolution plus immédiate, mais il faut d’abord fiabiliser la tooltip. Ensuite, on peut transformer le bouton `Créer` en prévisualisation vivante sans perdre le filet de sécurité manuel.
