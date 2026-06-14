# Level Editor Phase 1 Editable Level Model Spec

Cette spécification définit le **modèle de niveau éditable minimal** pour la Phase 1 du Level Editor de SuperMarkupWorld / IlMondoDelMarkup.

Objectif de la Phase 1:
- décrire un niveau de manière éditable;
- séparer les préoccupations HTML, CSS, dialogues, objectifs et métadonnées;
- préparer une conversion future vers un niveau jouable;
- ne rien casser dans le système actuel des niveaux.

Ce document reste volontairement au niveau de la spécification. Il ne modifie pas le moteur, ne refactorise pas les scripts existants et ne propose pas encore l’éditeur complet.

## 1. Objectif de la Phase 1

La Phase 1 doit établir un contrat de données stable pour un niveau éditable.

Elle doit permettre de:
- représenter un niveau sous une forme structurée et lisible;
- isoler les éléments de scène des données pédagogiques;
- décrire le CSS sans dépendre immédiatement d’un export runtime;
- stocker des dialogues et des objectifs de façon explicite;
- préparer plus tard un export vers du HTML/CSS jouable;
- conserver une compatibilité conceptuelle avec les niveaux actuels qui sont encore des fragments HTML importés.

La Phase 1 ne doit pas:
- créer un éditeur complet;
- ajouter une nouvelle boucle runtime;
- remplacer le système actuel de chargement des niveaux;
- imposer un nouveau format jouable immédiatement;
- casser les niveaux existants.

En pratique, la Phase 1 sert de **schéma de référence** pour tout niveau éditable futur.

## 2. Modèle de données minimal

Le modèle minimal recommandé est un objet racine contenant les sections suivantes:

- `metadata`
- `canvas`
- `components`
- `cssRules`
- `dialogues`
- `objectives`
- `validation`
- `backpack`

### Rôle de chaque section

#### `metadata`

Contient les informations générales du niveau:
- identifiant;
- titre;
- auteur;
- version;
- langue;
- statut;
- tags pédagogiques;
- compatibilité cible.

#### `canvas`

Décrit l’espace de jeu logique:
- dimensions;
- unité de référence;
- grille éventuelle;
- comportement de snapping;
- zones de travail;
- limites du niveau.

#### `components`

Contient les éléments éditables du niveau:
- blocs;
- plateformes;
- portes;
- personnages;
- dialogues associés aux objets;
- obstacles;
- triggers;
- collectibles.

#### `cssRules`

Contient la couche de style du niveau:
- règles globales;
- règles par composant;
- classes réutilisables;
- styles pédagogiques;
- styles runtime si nécessaires.

#### `dialogues`

Contient les textes narratifs et pédagogiques:
- introduction;
- indices;
- messages de réussite;
- messages d’erreur;
- dialogues liés à des triggers.

#### `objectives`

Contient les objectifs du niveau:
- objectif principal;
- objectifs secondaires;
- critères de réussite;
- contraintes de design;
- contraintes pédagogiques.

#### `validation`

Contient les règles de vérification:
- sélecteurs attendus;
- propriétés attendues;
- conditions de réussite;
- messages d’échec;
- indices progressifs.

#### `backpack`

Contient les fragments réutilisables:
- composants;
- sélecteurs;
- coordonnées;
- propriétés CSS;
- lignes de dialogue;
- snippets pédagogiques.

## 3. Exemple JSON minimal

Exemple volontairement petit, mais complet.

```json
{
  "metadata": {
    "id": "level_sample_01",
    "title": "Première porte",
    "author": "Teacher",
    "version": "0.1",
    "language": "fr",
    "status": "draft",
    "tags": ["intro", "positionnement", "css"],
    "targetMode": "teacher-builder"
  },
  "canvas": {
    "width": 960,
    "height": 540,
    "unit": "px",
    "grid": {
      "enabled": true,
      "step": 20
    },
    "snapping": {
      "enabled": false,
      "step": 10
    }
  },
  "components": [
    {
      "id": "platform_main",
      "type": "platform",
      "tag": "div",
      "classes": ["obstacle", "platform", "editable"],
      "attributes": {
        "data-role": "platform"
      },
      "textContent": "",
      "css": {
        "position": "absolute",
        "left": "48px",
        "bottom": "80px",
        "width": "220px",
        "height": "20px",
        "zIndex": "-1"
      },
      "pedagogicalHints": [
        "Utilise position absolute.",
        "Observe left, bottom, width et height."
      ],
      "runtimeRole": "obstacle"
    },
    {
      "id": "door_main",
      "type": "door",
      "tag": "div",
      "classes": ["obstacle", "door", "editable"],
      "attributes": {
        "data-role": "exit"
      },
      "textContent": "",
      "css": {
        "position": "absolute",
        "right": "100px",
        "bottom": "120px",
        "width": "40px",
        "height": "80px"
      },
      "pedagogicalHints": [
        "La porte est un repère de sortie.",
        "Elle doit rester lisible et atteignable."
      ],
      "runtimeRole": "goal"
    },
    {
      "id": "guide_npc",
      "type": "character",
      "tag": "div",
      "classes": ["npc", "guide"],
      "attributes": {
        "data-speaker": "guide"
      },
      "textContent": "",
      "css": {
        "position": "absolute",
        "left": "160px",
        "bottom": "120px",
        "width": "48px",
        "height": "64px"
      },
      "pedagogicalHints": [
        "Ce personnage peut déclencher un dialogue.",
        "Il aide l'élève sans imposer la solution."
      ],
      "runtimeRole": "npc"
    }
  ],
  "cssRules": [
    {
      "selector": ".editable",
      "declarations": {
        "boxSizing": "border-box"
      }
    },
    {
      "selector": "#platform_main",
      "declarations": {
        "background": "linear-gradient(rgba(98, 113, 120, 0.5), rgba(98, 113, 120, 0.5)), url('../images/pixeltexture.png') repeat"
      }
    }
  ],
  "dialogues": [
    {
      "id": "intro_01",
      "speaker": "guide_npc",
      "text": "Essaie de placer la porte correctement avec du vrai CSS.",
      "trigger": "onLevelStart",
      "condition": "always",
      "objectiveId": "objective_main",
      "type": "intro"
    }
  ],
  "objectives": [
    {
      "id": "objective_main",
      "title": "Atteindre la porte",
      "instruction": "Place une plateforme et une porte lisibles dans le niveau.",
      "primary": true
    }
  ],
  "validation": {
    "rules": [
      {
        "id": "rule_platform_exists",
        "expectedSelector": "#platform_main",
        "expectedProperty": "position",
        "expectedValue": "absolute",
        "successMessage": "La plateforme existe et est positionnée.",
        "failureHint": "Commence par positionner la plateforme."
      },
      {
        "id": "rule_door_position",
        "expectedSelector": "#door_main",
        "expectedProperty": "bottom",
        "expectedValue": "120px",
        "successMessage": "La porte est à la bonne hauteur.",
        "failureHint": "Vérifie la position verticale de la porte."
      }
    ]
  },
  "backpack": {
    "items": [
      {
        "kind": "component",
        "ref": "platform_main"
      },
      {
        "kind": "cssProperty",
        "ref": "position:absolute"
      },
      {
        "kind": "selector",
        "ref": "#door_main"
      },
      {
        "kind": "coordinate",
        "ref": {
          "left": "48px",
          "bottom": "80px"
        }
      },
      {
        "kind": "dialogueLine",
        "ref": "Essaie de placer la porte correctement avec du vrai CSS."
      }
    ]
  }
}
```

## 4. Composant éditable

Un composant éditable doit rester simple, explicite et exportable.

Structure minimale recommandée:

- `id`
- `type`
- `tag`
- `classes`
- `attributes`
- `textContent`
- `css`
- `pedagogicalHints`
- `runtimeRole`

### Rôle de chaque champ

#### `id`

Identifiant stable du composant.

#### `type`

Catégorie pédagogique ou fonctionnelle:
- `platform`
- `door`
- `character`
- `npc`
- `trigger`
- `collectible`
- `obstacle`
- `text`

#### `tag`

Balise HTML conseillée pour le rendu.

#### `classes`

Liste de classes CSS pour le style et le runtime.

#### `attributes`

Attributs HTML autorisés et contrôlés.

#### `textContent`

Texte affiché par le composant si nécessaire.

#### `css`

Propriétés CSS éditables du composant.

#### `pedagogicalHints`

Aides courtes pour expliquer le rôle du composant.

#### `runtimeRole`

Rôle du composant dans la logique du jeu:
- `obstacle`
- `goal`
- `npc`
- `trigger`
- `collectible`
- `decor`

## 5. CSS réel

Le CSS doit rester du vrai CSS, pas une abstraction opaque.

Deux stratégies sont possibles.

### Option A: CSS stocké par composant

Chaque composant possède un bloc de style directement lié à son identité.

Avantages:
- lecture simple;
- édition intuitive;
- export conceptuellement direct;
- bon alignement avec la pédagogie du jeu.

Limites:
- duplication possible;
- les styles communs sont moins faciles à mutualiser;
- peut devenir verbeux si le niveau est grand.

### Option B: règles CSS séparées

Le niveau possède une liste de règles CSS distinctes avec sélecteur et déclarations.

Avantages:
- séparation propre entre structure et style;
- meilleure réutilisation;
- plus proche d’un vrai fichier CSS;
- mieux adapté à l’export futur.

Limites:
- un peu plus complexe à manipuler pour une première version;
- nécessite une discipline sur les sélecteurs.

### Recommandation v0.1

Pour la Phase 1, je recommande:
- **CSS par composant comme source de saisie simple**;
- **règles CSS séparées comme forme interne de stockage exportable**.

Concrètement:
- l’éditeur peut afficher un style au niveau du composant;
- le modèle conserve aussi des règles globales dans `cssRules`;
- la conversion future choisira entre les deux selon le besoin.

Cette approche garde:
- la simplicité pédagogique;
- la possibilité de factoriser plus tard;
- la compatibilité avec un export HTML/CSS propre.

## 6. Dialogues

Le format des dialogues doit être lisible et minimal.

Champs recommandés:

- `speaker`
- `text`
- `trigger`
- `condition`
- `objectiveId`
- `type`

### Types de dialogue

- `intro`
- `hint`
- `success`
- `failure`

### Exemple de structure

```json
{
  "id": "dialogue_intro_01",
  "speaker": "guide_npc",
  "text": "Essaie de placer la porte correctement avec du vrai CSS.",
  "trigger": "onLevelStart",
  "condition": "always",
  "objectiveId": "objective_main",
  "type": "intro"
}
```

### Principes pédagogiques

- le dialogue doit pouvoir être déclenché par un événement simple;
- le texte doit rester court;
- une ligne peut aider sans résoudre;
- un dialogue peut être lié à un objectif;
- les dialogues doivent pouvoir être exportés séparément du HTML.

## 7. Objectifs et validation

Un objectif minimal doit permettre de décrire ce que le professeur attend sans enfermer l’élève dans une unique solution.

Champs recommandés:

- `id`
- `title`
- `instruction`
- `expectedSelector`
- `expectedProperty`
- `expectedValue`
- `successMessage`
- `failureHint`

### Exemple conceptuel

```json
{
  "id": "objective_main",
  "title": "Atteindre la porte",
  "instruction": "Place une plateforme et une porte lisibles dans le niveau.",
  "expectedSelector": "#door_main",
  "expectedProperty": "bottom",
  "expectedValue": "120px",
  "successMessage": "La porte est bien placée.",
  "failureHint": "Vérifie la hauteur de la porte."
}
```

### Lecture de la validation

Le but n’est pas de vérifier uniquement un pixel parfait.

La validation Phase 1 doit pouvoir:
- vérifier la présence d’un composant;
- vérifier une propriété CSS importante;
- relier la règle à un objectif;
- fournir un message utile à l’élève;
- laisser plusieurs solutions acceptables si le professeur le souhaite.

## 8. Backpack élargi

Le backpack de Phase 1 doit rester minimal, mais il doit déjà savoir représenter plusieurs types de fragments.

Contenu possible:
- `component`
- `cssProperty`
- `selector`
- `coordinate`
- `dialogueLine`

### Rôle du backpack en Phase 1

Le backpack ne doit pas encore implémenter toute la logique complète d’un futur éditeur.

Il doit seulement:
- stocker temporairement des fragments utiles;
- permettre la réutilisation rapide;
- préparer l’insertion assistée;
- conserver des éléments pédagogiques simples;
- rester lisible pour un élève ou un professeur.

### Principe prudent

Le backpack Phase 1 ne doit pas:
- écraser le contenu automatiquement;
- muter le niveau sans confirmation;
- devenir un conteneur opaque;
- mélanger trop tôt tous les types de données.

## 9. Export futur vers niveau jouable

Le modèle Phase 1 doit pouvoir être converti plus tard en ressources jouables.

### Export conceptuel vers HTML

Les `components` peuvent devenir:
- des éléments HTML réels;
- avec tag, classes, attributs et texte;
- injectés dans le fragment de niveau.

### Export conceptuel vers CSS

Les `cssRules` peuvent devenir:
- un bloc `<style>`;
- ou une feuille CSS externe;
- ou un style intégré à la structure du niveau.

### Export conceptuel vers dialogues

Les `dialogues` peuvent devenir:
- des blocs `data-*`;
- une structure JSON de runtime;
- des entrées injectées dans l’UI de dialogue.

### Export conceptuel vers validation

Les `validation` peuvent devenir:
- des règles exécutées après rendu;
- des tests de sélecteurs;
- des comparaisons de propriétés;
- des messages d’aide ou de réussite.

### Idée directrice

La Phase 1 ne doit pas encore exporter réellement tout cela dans le moteur.

Elle doit simplement produire un modèle suffisamment clair pour qu’un export futur soit mécanique et prévisible.

## 10. Compatibilité avec le système actuel

Avant toute implémentation, il faut vérifier les points suivants:

### Chargement des niveaux

- comment les niveaux sont actuellement chargés;
- comment les imports HTML sont résolus;
- comment un niveau devient visible dans la `.game-window`.

### Injection du HTML

- où le HTML du niveau est injecté;
- comment le fragment est extrait;
- comment les éléments `.hint` et `#goal` sont traités.

### Validation

- où les collisions sont validées;
- quels éléments déclenchent la progression;
- comment la logique de victoire est branchée.

### Dialogues

- où les bulles de dialogue sont stockées;
- comment elles sont affichées;
- comment elles sont parcourues.

### Progression

- quelle clé `localStorage` est utilisée;
- comment le niveau suivant est enregistré;
- comment éviter de casser la progression normale du joueur.

### Règle prudente

Tant que ces points ne sont pas cartographiés proprement, il ne faut pas:
- changer le format runtime;
- renommer les conventions de niveau;
- supprimer la compatibilité avec les niveaux HTML actuels.

## 11. Micro-POC recommandée

La plus petite preuve de concept possible doit rester hors runtime principal.

### Option recommandée

Créer un fichier exemple:
- `editable_level_sample.json`

Ou, si un script d’illustration est utile:
- un petit convertisseur isolé qui lit ce JSON et génère un aperçu textuel ou un HTML de démonstration hors moteur.

### Contraintes du micro-POC

- aucun branchement dans le jeu principal;
- aucune refonte de `game.js`;
- aucune refonte de `input.js`;
- pas d’intégration automatique dans les niveaux existants;
- pas de nouvel écran éditeur complet.

### Ce que le POC doit montrer

- qu’un niveau peut être représenté proprement;
- qu’un composant peut être décrit de manière complète;
- qu’un dialogue et un objectif peuvent coexister;
- qu’un export futur est plausible;
- que la Phase 2 pourra s’appuyer sur ce modèle.

## 12. Critères de réussite Phase 1

La Phase 1 est réussie si:

- le modèle peut représenter un niveau simple;
- le modèle sépare correctement HTML, CSS, dialogues, objectifs et métadonnées;
- le modèle peut être lu par un humain sans ambiguïté majeure;
- le modèle prépare un export conceptuel vers du HTML/CSS jouable;
- le modèle reste compatible avec l’architecture actuelle;
- le modèle prépare la Phase 2 palette de composants;
- aucun changement runtime lourd n’est nécessaire pour la définir.

### Critère pédagogique important

Le modèle doit rester compréhensible par un professeur et par un élève avancé.

S’il devient trop technique, il perd son intérêt pédagogique.

## Conclusion

La Phase 1 doit poser une base de données claire, modulaire et prudente.

Le bon résultat n’est pas encore un éditeur complet, mais un **contrat de niveau éditable minimal** capable de soutenir:
- l’export futur;
- la validation pédagogique;
- les dialogues;
- les objectifs;
- et la compatibilité avec les niveaux actuels.

En résumé: Phase 1 = **modèle structuré d’abord**, runtime ensuite.
