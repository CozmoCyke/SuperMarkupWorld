# Level Editor for Teachers and Advanced Students Plan

Ce rapport propose une architecture prudente pour transformer SuperMarkupWorld / IlMondoDelMarkup en forge de niveaux HTML/CSS intégrée au monde du jeu, sans refondre le moteur ni casser le mode élève actuel.

Sources d’audit principales:
- [index.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/index.html)
- [game.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/game.html)
- [js/game.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/game.js)
- [js/engine.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/engine.js)
- [js/input.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/input.js)
- [css/main.css](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/css/main.css)
- [levels/level0.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/levels/level0.html)
- [levels/level1.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/levels/level1.html)
- [levels/level4.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/levels/level4.html)
- [levels/level6.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/levels/level6.html)
- [levels/level7.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/levels/level7.html)
- [levels/level8.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/levels/level8.html)
- [levels/level9.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/levels/level9.html)
- [levels/level_end.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/levels/level_end.html)

## 1. Vision générale

L’éditeur doit être pensé comme une **forge de niveaux HTML/CSS** intégrée au monde du jeu.

L’idée centrale est simple:
- l’utilisateur ne manipule pas un outil abstrait séparé du jeu;
- il compose le niveau avec de vrais éléments HTML;
- il règle la scène avec du vrai CSS;
- il voit le résultat dans le même monde visuel que le jeu;
- il apprend en construisant, pas en remplissant des formulaires déconnectés.

Le projet a déjà une base favorable à cette vision:
- les niveaux sont actuellement injectés comme fragments HTML depuis des imports;
- les objets de jeu sont déjà des éléments DOM réels;
- le sandbox accepte du HTML saisi par l’élève;
- le système de tooltip/backpack montre déjà des attributs, des sélecteurs et des coordonnées;
- le debug expose des repères de position et un sélecteur de niveau.

En revanche, le moteur actuel reste orienté **jeu + sandbox**, pas **éditeur structuré**. Le Level Editor v0.1 doit donc être une couche de composition prudente au-dessus de l’existant, pas un moteur parallèle.

## 2. Modes d’utilisation

Je recommande de formaliser quatre modes strictement séparés.

### Student Builder Mode

Mode débloqué seulement après avoir terminé tous les niveaux.

Objectif:
- permettre à un élève avancé de créer un niveau simple;
- rester proche du jeu;
- proposer des aides;
- ne jamais imposer une solution unique.

Caractéristiques:
- palette limitée de composants de base;
- backpack élargi pour réutiliser des fragments;
- édition HTML/CSS guidée;
- preview immédiat;
- validation légère;
- pas de JavaScript libre;
- pas de réglages profonds de mission;
- pas d’accès à l’inspection brute complète.

### Teacher Builder Mode

Mode complet destiné aux professeurs.

Objectif:
- créer des niveaux complets;
- définir les objectifs pédagogiques;
- écrire les dialogues;
- régler les conditions de réussite;
- tester le niveau comme un élève;
- exporter un niveau partageable.

Caractéristiques:
- palette complète;
- édition HTML, CSS, dialogues et validation;
- configuration des objectifs et des indices;
- preview et test de niveau;
- contrôle de la progression et des métadonnées;
- export/import structuré;
- possibilité d’annoter ou verrouiller certains blocs.

### Dev Mode

Mode réservé au debug et à l’inspection technique.

Objectif:
- diagnostiquer le DOM;
- inspecter le runtime;
- charger un niveau brut;
- vérifier les sélecteurs;
- reproduire rapidement un niveau;
- importer/exporter sans filtrage fort pour les tests locaux.

Caractéristiques:
- accès à l’DOM brut;
- inspection des sélecteurs et coordonnées;
- chargement direct d’un niveau par index;
- export/import brut;
- tests de sécurité et de compatibilité;
- outils F10/F11/F9 réutilisés si possible.

### Mode jeu élève normal

Ce n’est pas un mode d’édition.

Rôle:
- jouer;
- apprendre;
- résoudre;
- utiliser les aides existantes.

Il doit rester inchangé autant que possible.

## 3. Interface proposée

L’éditeur doit ressembler au jeu, pas à un IDE générique.

### Zones principales

- zone de jeu / canvas HTML réel;
- palette de composants de base;
- backpack / sac élargi;
- panneau CSS;
- panneau HTML;
- panneau dialogues;
- panneau objectifs / validation;
- bouton Preview;
- bouton Test Level;
- bouton Export;
- bouton Import.

### Interaction souhaitée

- le canvas est la scène réelle du niveau;
- la palette insère des fragments HTML pédagogiques;
- le backpack contient des éléments réutilisables;
- le panneau CSS édite les règles de style liées au niveau;
- le panneau HTML montre et édite la structure du niveau;
- le panneau dialogues gère les NPC et les conseils;
- le panneau validation permet à un professeur de définir ce qui compte comme réussite.

### Principe d’ergonomie

- la palette propose;
- le backpack stocke;
- les panneaux expliquent;
- le preview montre;
- la validation vérifie;
- rien n’écrase le contenu sans geste volontaire.

## 4. Palette de composants de base

Je recommande de démarrer avec une palette très petite et lisible.

Pour chaque composant:
- tag HTML conseillé;
- classe CSS de base;
- propriétés CSS éditables;
- propriétés pédagogiques;
- propriétés runtime éventuelles.

### Bloc

- tag HTML conseillé: `div`
- classe CSS: `block`
- propriétés CSS éditables: `position`, `left`, `top`, `width`, `height`, `background`, `z-index`, `transform`
- propriétés pédagogiques: apprend la boîte, le placement et la taille
- propriétés runtime éventuelles: peut devenir obstacle, plateforme ou décor

### Plateforme

- tag HTML conseillé: `div` ou `p`
- classe CSS: `platform`
- propriétés CSS éditables: `position`, `left`, `bottom`, `width`, `height`, `z-index`
- propriétés pédagogiques: montre le rapport entre dimensions et collision
- propriétés runtime éventuelles: obstacle solide, support du joueur

### Mur

- tag HTML conseillé: `div`
- classe CSS: `wall`
- propriétés CSS éditables: `position`, `left`, `right`, `top`, `bottom`, `width`, `height`
- propriétés pédagogiques: enseigne les limites de la scène et le placement vertical
- propriétés runtime éventuelles: bord de carte, obstacle solide

### Porte

- tag HTML conseillé: `a` ou `div`
- classe CSS: `door`
- propriétés CSS éditables: `position`, `left`, `top`, `width`, `height`, `z-index`
- propriétés pédagogiques: introduit la notion de cible et de transition
- propriétés runtime éventuelles: sortie de niveau, trigger de passage

### Clé

- tag HTML conseillé: `span` ou `img`
- classe CSS: `key`
- propriétés CSS éditables: `position`, `left`, `top`, `transform`
- propriétés pédagogiques: composant collectible et conditionnel
- propriétés runtime éventuelles: collecte, vérification d’inventaire

### Texte

- tag HTML conseillé: `p` ou `span`
- classe CSS: `text`
- propriétés CSS éditables: `position`, `left`, `top`, `font-size`, `color`, `width`
- propriétés pédagogiques: texte, sélecteurs, typographie
- propriétés runtime éventuelles: aide, indice, marqueur narratif

### Image

- tag HTML conseillé: `img`
- classe CSS: `image`
- propriétés CSS éditables: `position`, `left`, `top`, `width`, `height`, `object-fit`, `transform`
- propriétés pédagogiques: média, cadrage, taille
- propriétés runtime éventuelles: décor, collectible, personnage visuel

### Personnage

- tag HTML conseillé: `div`
- classe CSS: `character`
- propriétés CSS éditables: `position`, `left`, `bottom`, `width`, `height`, `z-index`
- propriétés pédagogiques: entité vivante et lisible
- propriétés runtime éventuelles: collision, dialogue, état

### PNJ

- tag HTML conseillé: `div`
- classe CSS: `npc`
- propriétés CSS éditables: `position`, `left`, `bottom`, `width`, `height`
- propriétés pédagogiques: dialogue, déclencheur, condition
- propriétés runtime éventuelles: conversation, indice, validation de mission

### Zone de dialogue

- tag HTML conseillé: `div`
- classe CSS: `dialogue-zone`
- propriétés CSS éditables: `position`, `left`, `top`, `width`, `height`, `z-index`, `display`
- propriétés pédagogiques: zone d’interaction et de narration
- propriétés runtime éventuelles: ouverture d’un dialogue contextualisé

### Objectif

- tag HTML conseillé: `div`
- classe CSS: `goal`
- propriétés CSS éditables: `position`, `right`, `bottom`, `width`, `height`
- propriétés pédagogiques: explique la condition de victoire
- propriétés runtime éventuelles: déclenche le passage de niveau

### Obstacle

- tag HTML conseillé: `div`
- classe CSS: `obstacle`
- propriétés CSS éditables: `position`, `left`, `top`, `width`, `height`, `z-index`
- propriétés pédagogiques: collision, géométrie, espace négatif
- propriétés runtime éventuelles: bloquant, dangereux, mobile

### Collectible

- tag HTML conseillé: `span` ou `div`
- classe CSS: `collectible`
- propriétés CSS éditables: `position`, `left`, `top`, `width`, `height`
- propriétés pédagogiques: état ramassé / non ramassé
- propriétés runtime éventuelles: ajoute une clé, un indice ou une ressource

### Trigger / zone d’activation

- tag HTML conseillé: `div`
- classe CSS: `trigger`
- propriétés CSS éditables: `position`, `left`, `top`, `width`, `height`, `opacity`, `z-index`
- propriétés pédagogiques: zone invisible ou semi-visible
- propriétés runtime éventuelles: active un dialogue, un indice ou une action

## 5. Backpack / sac

Le backpack doit devenir un vrai sac pédagogique élargi.

Il doit pouvoir contenir:
- composants complets;
- fragments CSS;
- sélecteurs;
- coordonnées;
- classes;
- IDs;
- dialogues;
- snippets pédagogiques.

### Fonctions attendues

- copier depuis un composant existant;
- insérer dans HTML/CSS à la position du curseur;
- réutiliser un composant dans le niveau;
- griser réellement les boutons vides;
- afficher dans la tooltip uniquement l’info contenue dans le bouton survolé;
- ne jamais écraser le contenu sans choix volontaire.

### Lecture de l’état actuel

Le backpack existant est déjà une base de capture:
- il sait capturer ID, class, tag, CSS et coordonnées;
- il rend les boutons visibles ou grisés selon le contenu;
- il insère du texte au curseur dans `#htmlcommand`;
- il évite d’écraser la sélection sans décision explicite;
- il affiche un retour d’état “Sac : vide” ou un label concret.

Cela dit, il reste limité à des fragments textuels liés à la zone HTML command. Pour l’éditeur, il faudra une version plus large:
- stockage d’objets complets;
- stockage de fragments CSS séparés;
- insertion ciblée dans le bon panneau;
- conservation de métadonnées pédagogiques.

## 6. Positionnement avec vrai CSS

Le positionnement doit rester pédagogique et explicite.

Propriétés à mettre en avant:
- `position: absolute;`
- `left`
- `top`
- `width`
- `height`
- `z-index`
- `transform`
- classes réutilisables

### Règle de base

L’éditeur ne doit pas simuler un système de placement parallèle. Il doit enseigner le placement réel.

Exemple de logique:
- le composant est un vrai élément HTML;
- l’objet reçoit une classe de rôle;
- les coordonnées sont écrites dans le CSS;
- l’aperçu montre la conséquence réelle;
- le moteur continue de détecter les collisions comme aujourd’hui.

### Aide visuelle

Prévoir:
- grille optionnelle;
- affichage X/Y;
- snapping optionnel;
- inspection F10/F11 existante si possible;
- insertion intelligente des coordonnées dans le CSS.

### Recommandation pédagogique

Le CSS doit rester lisible:
- une règle par composant;
- coordonnées visibles;
- pas d’autogénération opaque;
- pas de “magie” cachée qui empêcherait l’élève de comprendre.

## 7. Dialogues du personnage

Les dialogues doivent devenir éditables comme des objets pédagogiques, pas seulement comme des bulles figées.

### Modèle simple proposé

Chaque dialogue peut contenir:
- personnage;
- texte;
- condition d’apparition;
- déclencheur;
- étape de mission;
- indice;
- message de réussite;
- message d’erreur.

### Représentation possible

Deux options raisonnables:
- JSON sidecar;
- attributs `data-*` sur les éléments.

### Recommandation

Pour v0.1, je recommande un modèle JSON lisible, éventuellement synchronisé avec des attributs `data-*` pour l’aperçu.

Exemple conceptuel:

```json
{
  "id": "dialogue_01",
  "character": "guide",
  "text": "Essaie une plateforme plus large.",
  "trigger": "onEnter",
  "condition": "#goal is not reached",
  "missionStep": 2,
  "hint": true,
  "successMessage": "",
  "errorMessage": ""
}
```

Le JSON est plus simple à valider, à exporter et à versionner.

## 8. Format de sauvegarde d’un niveau

Deux options sont possibles.

### Option A: `levelX.html` enrichi

Principe:
- un seul fichier HTML reste la source principale;
- il contient la scène, les objectifs, les hints et éventuellement des blocs de métadonnées en commentaires ou en `data-*`.

Avantages:
- très simple;
- compatible avec la structure actuelle;
- peu de refactoring;
- facile à charger via le système d’import existant;
- bon choix pour une v0.1 prudente.

Inconvénients:
- le fichier devient plus dense;
- HTML, CSS, dialogues et validation peuvent finir mélangés;
- l’export structuré sera moins propre à long terme.

### Option B: dossier de niveau

Structure possible:
- `level.html`
- `level.css`
- `level.json`
- `dialogues.json`
- `validation.json`

Avantages:
- séparation claire;
- plus robuste pour les niveaux complexes;
- meilleure maintenance à moyen terme;
- meilleur support des rôles professeur et développeur.

Inconvénients:
- plus de refactoring;
- plus de code de chargement;
- plus de surface de bug;
- moins prudent pour une première version.

### Recommandation pour v0.1

Je recommande **`levelX.html` enrichi** comme format principal de v0.1.

Pourquoi:
- c’est la forme la plus proche du moteur actuel;
- elle minimise les changements;
- elle permet de lancer l’éditeur sans réécrire le système de chargement;
- elle laisse la porte ouverte vers un futur dossier de niveau.

À moyen terme, le dossier multi-fichiers devient préférable, mais pas pour le premier palier.

## 9. Sécurité

Point critique: le mode élève ne doit pas devenir un exécuteur libre de JavaScript.

### Règles indispensables

- ne pas autoriser librement `<script>` dans les niveaux élèves;
- bloquer ou filtrer `onclick`, `onerror` et les attributs événementiels;
- limiter les médias externes;
- prévoir un mode laboratoire local séparé pour les tests avancés;
- garder le HTML/CSS pédagogique sans JavaScript libre dans le mode élève.

### Lecture du risque actuel

Le niveau expérimental local actuel montre déjà qu’un HTML injecté peut exécuter des comportements actifs. Cela est utile pour le debug, mais dangereux pour un niveau élève public.

### Mesure de prudence

Séparer clairement:
- runtime élève sécurisé;
- laboratoire local;
- mode professeur;
- mode développeur/debug.

### Filtrage recommandé

- whitelist de balises autorisées;
- suppression des attributs commençant par `on`;
- filtrage des URLs externes;
- désactivation du JS libre en mode élève;
- actions contrôlées uniquement via un vocabulaire fermé si comportement nécessaire.

## 10. Validation pédagogique

Le professeur doit pouvoir définir la réussite au niveau pédagogique, pas seulement la collision du jeu.

### Ce qu’il doit pouvoir définir

- objectif principal;
- composants attendus;
- sélecteurs attendus;
- propriétés CSS attendues;
- texte ou dialogue attendu;
- conditions de réussite;
- indices progressifs.

### Exemple de règle pédagogique

- l’élève doit créer un `div.platform`;
- il doit utiliser `position: absolute`;
- il doit régler `left` et `top` dans une plage attendue;
- il doit ajouter un dialogue lisible;
- il doit garder les objets dans le canvas;
- il doit atteindre le goal sans casser la lisibilité.

### Forme de validation

Je recommande une validation multicouche:
- validation structurelle;
- validation CSS;
- validation narrative;
- validation runtime.

### Principe important

La validation ne doit pas imposer une solution unique:
- elle doit accepter plusieurs formes équivalentes;
- elle doit vérifier l’intention pédagogique;
- elle doit donner des indices progressifs, pas un verdict binaire trop tôt.

## 11. Plan d’implémentation par étapes

### Phase 0: audit du système actuel des niveaux

Objectif:
- cartographier les niveaux, les imports, les dialogues, les règles de collision et la progression.

Résultat attendu:
- inventaire stable des points d’extension;
- risque de régression réduit.

### Phase 1: modèle de niveau éditable minimal

Objectif:
- définir une structure légère de niveau éditable sans changer le moteur en profondeur.

Résultat attendu:
- un niveau source clair;
- quelques métadonnées explicites;
- une base pour exporter/importer.

### Phase 2: palette simple de composants

Objectif:
- proposer quelques composants simples et lisibles.

Résultat attendu:
- insertion rapide de blocs, texte, plateformes, triggers, etc.

### Phase 3: backpack élargi

Objectif:
- étendre le sac à des fragments plus variés.

Résultat attendu:
- capture, réutilisation et insertion plus riches.

### Phase 4: édition CSS/HTML avec preview

Objectif:
- permettre l’édition réelle du code avec aperçu immédiat.

Résultat attendu:
- le niveau se met à jour sans quitter l’éditeur.

### Phase 5: dialogues PNJ

Objectif:
- rendre les dialogues éditables et liés aux conditions.

Résultat attendu:
- narration et pédagogie éditables.

### Phase 6: validation pédagogique

Objectif:
- faire vérifier les objectifs du niveau.

Résultat attendu:
- validation professeur utile, claire et non rigide.

### Phase 7: export/import

Objectif:
- sauvegarder et recharger les niveaux.

Résultat attendu:
- niveau partageable et réutilisable.

### Phase 8: mode professeur

Objectif:
- donner une interface complète mais contrôlée.

Résultat attendu:
- création avancée sans mélanger les usages.

### Phase 9: mode élève avancé

Objectif:
- offrir une création simplifiée après la fin du parcours.

Résultat attendu:
- édition accessible, pas intimidante.

### Phase 10: durcissement sécurité

Objectif:
- verrouiller les surfaces dangereuses.

Résultat attendu:
- séparation forte entre jeu, éditeur sécurisé et laboratoire local.

## 12. Risques techniques

### Casser le mode jeu actuel

Risque:
- l’éditeur peut perturber la boucle de jeu, la progression ou les collisions.

Réponse:
- garder les chemins runtime intacts;
- isoler l’éditeur dans une couche séparée;
- éviter les remplacements globaux immédiats.

### Mélanger éditeur et runtime

Risque:
- les règles d’édition et les règles de jeu se contaminent.

Réponse:
- distinguer les modes;
- distinguer les modèles de données;
- distinguer les panneaux UI et le runtime.

### Autoriser trop de JavaScript

Risque:
- perte de sécurité;
- comportements imprévisibles;
- niveaux non pédagogiques.

Réponse:
- interdire le JS libre en mode élève;
- réserver les essais libres au laboratoire local.

### Rendre l’interface trop complexe

Risque:
- l’éditeur devient plus dur que le jeu lui-même.

Réponse:
- commencer avec peu de composants;
- révéler les options avancées progressivement.

### Perdre la simplicité pédagogique

Risque:
- l’outil ressemble à un IDE généraliste.

Réponse:
- garder la métaphore du monde;
- rester proche des vrais composants HTML/CSS;
- expliquer chaque aide.

### Créer un format trop rigide

Risque:
- impossibilité de faire des niveaux expressifs.

Réponse:
- accepter plusieurs solutions;
- séparer structure, dialogue et validation;
- garder une extension future vers un format dossier.

## 13. Recommandation finale

### Ce qu’il faut faire en premier

1. Stabiliser le modèle de niveau éditable minimal.
2. Définir les quatre modes et leurs frontières.
3. Garder le gameplay actuel inchangé.
4. Choisir un format v0.1 simple, probablement `levelX.html` enrichi.
5. Faire une micro-preuve de concept très ciblée, pas un éditeur complet.

### Ce qu’il ne faut surtout pas faire tout de suite

1. Ne pas refactorer tout le moteur.
2. Ne pas casser les imports HTML existants.
3. Ne pas fusionner mode élève, mode professeur et mode debug.
4. Ne pas autoriser du JavaScript libre dans le mode élève.
5. Ne pas partir directement sur un format multi-fichiers complexe si la v0.1 peut rester simple.

### Fichiers à modifier seulement après audit

Après validation de l’architecture, les premiers fichiers candidats seraient:
- [game.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/game.html)
- [js/game.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/game.js)
- [js/input.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/input.js)
- [js/engine.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/engine.js)
- [css/main.css](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/css/main.css)
- quelques fichiers de [levels/](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/levels/)

### Première preuve de concept recommandée

La meilleure micro-preuve de concept n’est pas un éditeur entier.

Je recommande plutôt:
- un mini mode Builder isolé;
- une palette de 3 composants;
- un backpack élargi limité;
- un preview en lecture seule;
- une sauvegarde `levelX.html` enrichie;
- aucune exécution de JavaScript libre en mode élève.

Cette première preuve suffit pour tester la faisabilité sans prendre le risque d’un gros refactoring prématuré.

## Conclusion

Le meilleur chemin est progressif:
- conserver le moteur actuel;
- formaliser les modes;
- enrichir le niveau HTML existant;
- garder le pédagogique au centre;
- sécuriser très tôt le mode élève.

En bref, la v0.1 doit être une **forge de niveaux HTML/CSS guidée**, pas un éditeur complet ni un IDE déguisé.
