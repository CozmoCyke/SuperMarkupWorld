# LEVEL_EDITOR_POC_EDIT_RUNTIME_BRIDGE_FIX_REPORT

## Cause exacte de la rupture
- `Preview edit` lisait encore le proxy caché du parent avant de lire l'éditeur runtime visible.
- Quand l'utilisateur modifiait `Edit`, le vrai texte changé vivait dans le textarea du runtime intégré, pas dans la copie cachée.
- Résultat: `Preview edit` appliquait parfois le HTML original, le store de brouillons restait vide, `Copy edited level HTML` restituait l'original, et `Reset all` semblait sans effet.

## Champ `Edit` réellement utilisé
- Le champ réellement modifié par l'utilisateur est le textarea runtime visible dans le jeu intégré.
- Le proxy `#preview-debug-editor-proxy` du parent est conservé comme miroir, mais il ne doit plus être la source de vérité.
- La lecture de l'édition se fait désormais depuis le textarea runtime quand il existe, avec synchronisation du proxy en secours.

## Méthode de mapping vers le composant runtime
- Le `Sac evolue` produit des entrées avec un `recordKey` stable.
- Le runtime mappe les brouillons vers le bon noeud via:
  - le `selector` du composant;
  - le HTML original normalise;
  - sinon l'index DOM (`order`) comme repli.
- Cela permet de retrouver aussi bien `goal` que des composants sans `id`.

## Structure du store de brouillons
- Les brouillons sont conserves en memoire dans `previewEditRecords`.
- Chaque record stocke:
  - `key`
  - `item`
  - `originalHtml`
  - `currentHtml`
  - `currentElement`
- Le store est aussi persiste dans `localStorage` sous `level-editor-poc:preview-drafts` pour que le runtime debug puisse appliquer les changements.

## Methode d'export avec brouillons
- `Copy edited level HTML` reconstruit le niveau courant a partir du HTML source charge.
- Il applique ensuite chaque brouillon actif:
  - d'abord par remplacement direct de la chaine originale;
  - sinon par parse DOM + remplacement du noeud cible.
- L'export ne relit plus seulement le HTML original du niveau.

## Resultats des tests
- `goal`:
  - selection OK;
  - HTML de `Edit` mis a jour;
  - `Preview edit` applique `left:700px;bottom:60px;`;
  - `Copy edited level HTML` contient bien la modification;
  - `Reset all` restaure l'HTML d'origine.
- Composant sans `id`:
  - selection OK sur `p.platform.obstacle.move-up-down`;
  - modification appliquee en memoire;
  - export contient `bottom:180px;left:170px;`;
  - `Reset all` remet l'export a l'original.

## Validation navigateur
- POC ouverte sur `http://127.0.0.1:8000/tools/level-editor-poc/preview.html`.
- Niveau 6 charge dans le rendu real debug.
- `Refresh components` fonctionne.
- `Preview edit` applique les brouillons en memoire/runtime.
- `Copy edited level HTML` copie le HTML modifie.
- `Reset all` nettoie le store et restaure l'etat original.
- Les logs navigateur verifient qu'aucune nouvelle erreur n'apparait sur ce flux.

## Fichiers modifies
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\tools\level-editor-poc\preview.html`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\game.js`

## Etat Git final
- Pas de commit.
- Worktree encore sale avec des modifications preexistantes non liees a cette tache.
- Pour cette tache, seuls `tools/level-editor-poc/preview.html` et `js/game.js` ont ete ajustes.
