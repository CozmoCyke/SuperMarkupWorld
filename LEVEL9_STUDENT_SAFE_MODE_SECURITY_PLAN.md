# Level 9 Student Safe Mode Security Plan

## 1. Résumé du danger actuel

Le niveau expérimental `level9` est un laboratoire local puissant, mais il n’est pas sûr pour un usage élève tel quel.

Constats vérifiés :

- `<script>` injecté via `#htmlcommand` s’exécute réellement.
- Les attributs événementiels comme `onclick` et `onerror` s’exécutent aussi.
- Le code injecté peut lire et modifier le DOM du jeu.
- Il peut lire `stats.level`.
- Il peut modifier `#htmlcommand`.
- Il peut perturber le live preview en déclenchant un événement `input`.
- Les liens et médias externes peuvent déclencher du comportement actif.

Conclusion immédiate :

- le mode actuel est un **laboratoire local dangereux assumé** ;
- il ne doit pas être présenté comme une version élève sécurisée ;
- il faut distinguer clairement le laboratoire local du futur mode élève.

## 2. Séparation claire des modes

### Mode A - Laboratoire local

Objectif :

- garder la liberté actuelle pour l’exploration, le debug et les essais avancés.

Caractéristiques :

- HTML libre conservé ;
- JavaScript libre accepté ;
- risque assumé ;
- usage réservé au développement local ;
- aucun élève ;
- aucune version publique ;
- avertissement explicite visible.

### Mode B - Mode élève sécurisé

Objectif :

- permettre une progression pédagogique sûre, lisible et stable.

Caractéristiques :

- balises autorisées limitées ;
- attributs autorisés limités ;
- attributs événementiels supprimés ;
- URLs externes filtrées ;
- styles trop dangereux bloqués ou limités ;
- aucun JavaScript libre ;
- comportement actif remplacé par des actions contrôlées.

## 3. Liste blanche proposée de balises

Balises de base proposées pour un mode élève :

- `div`
- `p`
- `span`
- `h1`
- `h2`
- `button`
- `ul`
- `li`
- `section`
- `article`
- éventuellement `img` avec prudence renforcée

Balises à exclure dans le mode élève :

- `script`
- `iframe`
- `object`
- `embed`
- `link`
- `meta`
- `form`
- `input` si trop risqué pour le niveau visé

## 4. Liste blanche proposée d’attributs

Attributs raisonnables à conserver pour un mode élève :

- `id`
- `class`
- `style`
- `data-action`
- `data-value`
- `alt`
- éventuellement `src` si filtré et contrôlé

Attributs à bloquer par défaut :

- tous les attributs événementiels
- `onclick`
- `onerror`
- `onload`
- `oninput`
- `onmouseover`
- `onfocus`
- `onanimationstart`
- et, plus généralement, tout attribut commençant par `on`

## 5. Liste noire stricte

Doit être interdite dans le mode élève :

- `script`
- `iframe`
- `object`
- `embed`
- `link`
- `meta`
- `form`
- `input` si jugé trop risqué pour l’exercice
- tout attribut commençant par `on`
- toute URL externe non autorisée
- tout code JavaScript libre écrit par l’élève

## 6. Stratégie anti-attributs événementiels

Règle de sécurité recommandée :

- supprimer tous les attributs commençant par `on`
- ne jamais laisser passer `onclick`, `onerror`, `onload`, `oninput`, etc.

But :

- empêcher l’exécution de JavaScript injecté par attribut HTML ;
- garder le comportement lisible et pédagogique ;
- éviter les effets de bord invisibles.

## 7. Stratégie pour les URLs externes

Recommandation :

- bloquer par défaut les URLs externes dans le mode élève ;
- si `src` ou `href` est autorisé, le limiter à une liste blanche locale ou à un schéma contrôlé ;
- éviter les chargements distants non maîtrisés ;
- empêcher les redirections ou comportements hors jeu.

Conséquence pédagogique :

- les élèves se concentrent sur HTML/CSS et non sur des ressources tiers ou des effets réseau.

## 8. Stratégie pour les styles CSS dangereux

À surveiller ou limiter dans le mode élève :

- styles qui masquent toute l’interface ;
- styles qui déplacent le contenu hors de la zone visible ;
- styles qui rendent l’élément impossible à manipuler ;
- styles qui créent des comportements très perturbants.

Approche recommandée :

- commencer avec une whitelist simple de propriétés utiles ;
- bloquer progressivement les propriétés trop agressives si elles posent problème ;
- conserver seulement les styles nécessaires à l’apprentissage.

## 9. Proposition future `data-action`

La meilleure voie pédagogique n’est pas le JavaScript libre, mais un ensemble fermé d’actions interprétées par le moteur.

Proposition initiale de comportements :

- `data-action="bounce"`
- `data-action="change-color"`
- `data-action="toggle-class"`
- `data-action="show-message"`
- `data-action="grow"`
- `data-action="move-right"`

Principe :

- l’élève écrit un attribut contrôlé ;
- le moteur traduit cet attribut en comportement autorisé ;
- aucun JS libre n’est exécuté ;
- le système reste prévisible et testable.

## 10. Plan de patch progressif en 3 étapes

### Étape 1 - Avertissement local clair

Objectif :

- afficher un avertissement explicite dans `level9` ;
- signaler que le niveau est un laboratoire local dangereux ;
- empêcher toute ambiguïté sur le statut du niveau.

Contenu attendu :

- message clair de type “mode local / expérimental / non sécurisé” ;
- rappel que ce n’est pas un mode élève ;
- rappel que des scripts et attributs actifs peuvent s’exécuter.

### Étape 2 - Sanitizer / whitelist pour mode élève

Objectif :

- créer un flux séparé pour la version sécurisée ;
- autoriser uniquement les balises et attributs pédagogiques utiles ;
- supprimer les attributs événementiels ;
- bloquer le JavaScript libre.

Résultat attendu :

- le mode élève devient stable ;
- le contenu reste pédagogique ;
- le risque de corruption du jeu baisse fortement.

### Étape 3 - Système `data-action` contrôlé

Objectif :

- offrir du comportement sans JS libre ;
- garder un lien direct entre code et effet visuel ;
- rendre les actions simples, lisibles et sûres.

Résultat attendu :

- le jeu devient plus expressif sans perdre sa sécurité ;
- l’élève apprend une logique de comportement encadré ;
- les scénarios sont testables et reproductibles.

## 11. Risques restants

Même avec un mode élève filtré, il restera des risques :

- complexité de la whitelist ;
- styles trop agressifs encore possibles si trop de propriétés sont autorisées ;
- confusion entre laboratoire local et mode élève si l’interface n’est pas très claire ;
- maintenance du système `data-action` ;
- risque d’effets de bord avec les niveaux existants si le mode partagé n’est pas bien isolé.

## 12. Recommandation finale

Recommandation :

- **encadrer**.

Décision concrète :

- garder `level9` comme laboratoire local dangereux assumé ;
- ne pas le présenter comme mode élève sécurisé ;
- préparer ensuite un vrai mode élève séparé avec whitelist ;
- réserver le comportement avancé à un futur système `data-action`.

## Conclusion

La bonne hiérarchie est :

1. laboratoire local libre et dangereux ;
2. mode élève filtré ;
3. comportements contrôlés via `data-action`.

Cette séparation est la plus sûre pédagogiquement et la plus claire pour les élèves.
