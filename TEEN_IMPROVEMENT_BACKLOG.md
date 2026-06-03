# Teen Improvement Backlog

Date: 2026-06-03
Reference commit: `0f784de Add initial French localization`

| Priorité | Type | Fichier concerné | Problème | Amélioration proposée | Risque | Effort estimé |
|---|---|---|---|---|---|---|
| Haute | pédagogie | `levels/level0.html` | L’entrée en jeu n’explique pas clairement le lien entre `div` et plateforme | Ajouter une phrase très courte sur HTML structure / CSS position | Faible | Faible |
| Haute | pédagogie | `levels/level3.html` | Les unités `px` et `%` arrivent sans exemple concret | Ajouter un micro-exemple non interactif | Faible | Faible |
| Haute | texte | `levels/level4.html` | La consigne est un peu longue | La couper en deux phrases plus directes | Faible | Faible |
| Haute | pédagogie | `levels/level5.html` | Le timing de saut est trop proche d’une devinette | Dire explicitement quand modifier la hauteur | Faible | Faible |
| Haute | feedback | `js/engine.js` | Les erreurs renvoient surtout au reset | Ajouter un message court et explicite sur la cause probable | Moyen | Moyen |
| Haute | feedback | `js/input.js` | Le bouton valide sans explication de ce qui a changé | Ajouter une confirmation du type “ta plateforme a bien été créée” | Faible | Faible |
| Haute | progression | `levels/level6.html` | Le niveau 6 est le plus surprenant | Ajouter un indice progressif avant l’exercice `p` vs `div` | Faible | Faible |
| Haute | technique | `game.html` | Texte et logique sont mélangés | Séparer progressivement les chaînes du JS inline | Moyen | Moyen |
| Haute | technique | `levels/*.html` | Les textes et la structure de niveau sont mélangés | Extraire les consignes dans une source de texte légère | Moyen | Moyen |
| Moyenne | UX | `game.html` | Les bulles d’aide sont un peu denses | Raccourcir certaines phrases et uniformiser la navigation | Faible | Faible |
| Moyenne | accessibilité | `css/main.css` | UI visuellement riche mais dense | Réduire quelques contrastes de surcharge et améliorer les espacements | Faible | Moyen |
| Moyenne | progression | `js/game.js` | L’élève ne voit pas toujours ce qu’il a appris | Ajouter un court rappel de notion avant ou après chaque niveau | Faible | Moyen |
| Moyenne | technique | `game.html` / `js/game.js` | HTML Imports et polyfill vieillissants | Prévoir une migration progressive hors HTML Imports | Moyen | Élevé |
| Moyenne | technique | `js/input.js` | Injection HTML directe dans le sandbox | Mieux encadrer les entrées et expliquer clairement ce qui est attendu | Faible | Moyen |
| Moyenne | pédagogie | `levels/level2.html` | Niveau de transition peu explicite | Ajouter un rappel de l’objectif du niveau | Faible | Faible |
| Moyenne | pédagogie | `levels/level7.html` | La fin approche mais l’apprentissage n’est pas récapitulé | Ajouter une phrase de synthèse | Faible | Faible |
| Moyenne | pédagogie | `levels/level8.html` | Pas de bilan final des acquis | Ajouter un écran ou une phrase de “tu as appris…” | Faible | Moyen |
| Basse | texte | `index.html` | L’accueil reste un peu générique | Ajouter une phrase “ce que tu vas apprendre” plus explicite | Faible | Faible |
| Basse | texte | `game.html` | Certains libellés de navigation sont très courts | Raccourcir ou standardiser `préc.` / `suiv.` selon le besoin visuel | Faible | Faible |
| Basse | technique | `css/*.css` | Dépendance à une police locale et à un style très chargé | Préparer une version plus légère visuellement pour les sessions classe | Faible | Moyen |

## Notes de priorisation

- `Haute` = à faire en premier si l’objectif est de rendre le jeu plus clair pour des 15 ans.
- `Moyenne` = utile, mais après les corrections les plus sûres.
- `Basse` = amélioration de confort ou de finition.

## Conseils d’utilisation du backlog

- Commencer par les lignes qui ne touchent qu’au texte.
- Ensuite seulement, introduire le feedback et les indices progressifs.
- Garder la mécanique de jeu intacte tant que les retours de terrain ne sont pas stables.
- Traiter la partie technique comme un chantier séparé pour éviter de mélanger refactorisation et amélioration pédagogique.
