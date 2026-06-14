# EDIT_INSERTABLE_OBJECTS_CATALOG

## Scope

This catalog is based on the real code paths that matter for `Edit`:

- `js/input.js:68-87` injects the editor HTML into `#sandbox` and auto-tags direct children.
- `js/input.js:415-420` defines what the backpack can actually capture.
- `js/game.js:112-197` and `js/game.js:366-446` publish runtime components for the debug/editor preview.
- `js/collisions.js:27-43` and `js/engine.js:81-165` define what becomes a collision object and what triggers win/lose logic.
- `css/main.css`, `css/hazards.css`, `css/actors.css`, `css/animations.css` define the real visual and motion contract.

Important rule:

- direct children of `#sandbox` are auto-classed;
- `div` -> `platform obstacle`
- `p` -> `platform obstacle move-up-down`
- `span` -> `platform-no-bottom obstacle`
- `a` and `img` are left as-is

So the tag alone is not enough. The final class list is what makes an element playable.

## Main Catalog

| Objet pedagogique | Balise HTML | Classes obligatoires | Classes facultatives | ID requis ? | Styles utiles | Role visuel | Role gameplay | Collision | Animation | Exemple reel | Niveau source | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `div` (bloc de base) | `div` | Aucune pour la saisie; `platform obstacle` est auto-ajoute sur un enfant direct de `#sandbox` | Toute classe voulue, mais `obstacle` est la clef de collision | Non | `left/right/top/bottom/width/height/position/z-index/background/background-image/color/border/border-radius/opacity/display/visibility/overflow/transform` | Bloc rectangulaire simple | Brique de niveau / surface editable | Oui si `obstacle` est present | Aucune par defaut | `game.html:125`; `levels/level0.html:4-8` | `0-9`, `game.html` | `officiellement utilisé` |
| `p` (plateforme mobile) | `p` | Aucune pour la saisie; `platform obstacle move-up-down` est auto-ajoute | `move-up-down-alt`, `move-left-right`, autres classes visuelles | Non | Meme palette que `div`; `display` et `position` sont importants | Plateforme texte/bloc mobile | Plateforme dynamique | Oui si `obstacle` est present | `move-up-down` par defaut; autres `move-*` possibles manuellement | `levels/level6.html:7-8` | `6`, `9` | `officiellement utilisé` |
| `span` (plateforme sans fond) | `span` | Aucune pour la saisie; `platform-no-bottom obstacle` est auto-ajoute | Classes visuelles ou d'animation manuelles | Non | Meme palette que `div`; la largeur/hauteur viennent surtout du CSS | Bloc fin, sans fond specifique | Surface collidable, nom trompeur | Oui si `obstacle` est present | Aucune par defaut | `levels/level0.html:19`; `js/input.js:80-85` | `0-9` via saisie, pas dans les niveaux officiels | `reconnu par le gameplay` |
| `platform` | `div` ou `p` | `obstacle` + `platform` si on l'ecrit manuellement | `move-up-down`, `move-up-down-alt`, `move-left-right` | Non | `width/height/position/z-index/background/background-image` | Plateforme standard grise | Surface solide | Oui | Possible via `move-*` | `css/main.css:472-493`; `levels/level6.html:7-8` | `6`, `game.html` | `reconnu par le gameplay` |
| `platform-no-bottom` | `span` | `obstacle` + `platform-no-bottom` si ecrit manuellement; auto-applique sur `span` | Classes d'animation manuelles | Non | `width/height/position/z-index/background/background-image` | Plateforme bleue | Surface solide | Oui | Possible via `move-*` | `css/main.css:484-494`; `js/input.js:83` | `Edit` + preview, pas de niveau officiel | `reconnu par le gameplay` |
| `levelplatform` | `div` | `obstacle` + `levelplatform` | Classes d'animation manuelles | Non | `width/height/position/z-index/background/background-image` | Plateforme verte de niveau | Surface solide officielle | Oui | Possible via `move-*` | `levels/level0.html:4-8`; `levels/level9.html:4-11` | `0-9` | `officiellement utilisé` |
| `wall` | `div` | `obstacle` + `wall` | `wallleft`, `wallright` quand la muraille appartient au runtime | Non | `width/height/position/right/left/background/box-shadow` | Mur brun | Barriere solide | Oui | Aucune par defaut | `levels/level0.html:5,8`; `game.html:111-113` | `0-9`, `game.html` | `officiellement utilisé` |
| `wallleft` | `div` | `obstacle` + `wall` + `wallleft` | Classes d'animation manuelles | Non | `width/height/position/left/float/background` | Bord gauche du cadre runtime | Barriere fixe du decor | Oui | Aucune par defaut | `game.html:111-113`; `css/main.css:449-456` | Runtime seulement | `runtime seulement` |
| `wallright` | `div` | `obstacle` + `wall` + `wallright` | Classes d'animation manuelles | Non | `width/height/position/right/float/background` | Bord droit du cadre runtime | Barriere fixe du decor | Oui | Aucune par defaut | `game.html:111-113`; `css/main.css:441-448` | Runtime seulement | `runtime seulement` |
| `water` | `div` | `obstacle` + `water` | `deathfield` si on veut la bordure lethale runtime | Non | `width/height/position/z-index/background/background-image` | Eau animee | Barriere visuelle / solide dans le cadre | Oui | Aucune par defaut | `game.html:113-117`; `levels/level8.html:16-19` | `8`, `game.html` | `officiellement utilisé` |
| `lava` | `div` | `obstacle` + `lava` | Souvent combine avec `deathfield` | Non | `width/height/position/z-index/background/background-image` | Lave animee | Habillage de hazard | Oui | Aucune par defaut | `levels/level8.html:16-19`; `css/hazards.css:1-5` | `8` | `officiellement utilisé` |
| `deathfield` | `div` | `obstacle` + `deathfield` | `water`, `lava` pour l'habillage | Non | `width/height/position/bottom/z-index/background/opacity` | Zone neutre clair / sol de mort | Mort immediate dans le moteur | Oui | Aucune par defaut | `game.html:113-117`; `levels/level8.html:16-19` | `8`, `game.html` | `officiellement utilisé` |
| `goal` | `div` | `obstacle` + `goal` | Classes visuelles additionnelles possibles | Non | `width/height/position/background/background-image/z-index` | Porte / objectif jaune-vert | Victoire de niveau | Oui | Aucune par defaut | `levels/level0.html:21`; `js/engine.js:115-121` | `0-9` | `officiellement utilisé` |
| `friend` | `div` | `obstacle` + `friend` | Classes visuelles additionnelles possibles | Non | `width/height/position/background/background-image` | Ami / personnage final | Declenche la fin d'histoire | Oui | Aucune par defaut | `levels/level7.html:7`; `levels/level8.html:7` | `7-8` | `officiellement utilisé` |
| `hint` | `div` | `hint` | Classes de style internes du texte | Non | `display/overflow/color/font-size/font-weight` | Bulle narrative cachee puis affichee | Dialogue / aide | Non | Aucune | `levels/level0.html:9-20`; `js/game.js:366-467` | `0-9` | `officiellement utilisé` |
| `lava-pillar-left` | `div` | `obstacle` + `lava-pillar-left` | Aucune speciale | Non | `width/height/position/float/background/z-index` | Pilier gauche de lave | Decor dans la cuve de lave | Oui | Aucune par defaut | `levels/level8.html:16-19`; `css/hazards.css:7-17` | `8` | `officiellement utilisé` |
| `lava-pillar-right` | `div` | `obstacle` + `lava-pillar-right` | Aucune speciale | Non | `width/height/position/left/background/z-index` | Pilier droit de lave | Decor dans la cuve de lave | Oui | Aucune par defaut | `levels/level8.html:16-19`; `css/hazards.css:19-30` | `8` | `officiellement utilisé` |
| `h1-h6` | `h1`, `h2`, `h3`, `h4`, `h5`, `h6` | Aucune | Classes de style si l'eleve les ajoute | Non | `color/display/position/transform/background` selon besoin | Titres, textes decoratifs | HTML de contenu, pas du gameplay | Non | Aucune | `game.html:74-105`; `levels/level_end.html:5-7` | Runtime et niveaux, mais sans regle de jeu | `HTML générique` |
| `button` | `button` | Aucune | `type`, `title`, `onclick` existe dans le runtime mais ne doit pas etre propose comme normal | Non | `display/background/border/border-radius/color/transform` | Bouton d'interface | Commande UI, pas un objet de niveau | Non | Aucune | `game.html:79`; `game.html:137-143`; `levels/level_end.html:8` | Runtime / end screen | `HTML générique` |
| `img` | `img` | Aucune | `src`, `alt`, `title` | Non | `width/height/position/opacity/display/border/border-radius/transform` | Image ou sprite | Visuel seulement | Non | Aucune | `game.html:84`; `game.html:192` | Runtime + HTML libre | `HTML générique` |
| `a` | `a` | Aucune | `href`, `title`, `target`, `rel` si l'eleve les ajoute | Non | `color/display/position/border/transform` | Lien HTML | Pas de contrat gameplay; `href` est seulement lu/loggue dans `js/input.js` | Non | Aucune | `js/input.js:75-77`; `js/input.js:81` | HTML libre / sandbox | `HTML générique` |
| `ul/li` | `ul`, `li` | Aucune | Classes de style si ajoutees | Non | `display/position/color/background/border` | Liste HTML | Contenu normal | Non | Aucune | `js/input.js:420`; `game.html:190-204` | HTML libre / capture | `HTML générique` |
| `section/article` | `section`, `article` | Aucune | Classes de style si ajoutees | Non | `display/position/background/border/padding` | Conteneur HTML | Contenu normal | Non | Aucune | `game.html:122-145`; `js/input.js:420` | Runtime UI / HTML libre | `HTML générique` |
| `#guy` | `div` | `collider` + `id="guy"` | Classes runtime internes du player | Oui | `width/height/position/bottom/left/background/background-image` | Joueur / avatar | Sujet de collision, pas obstacle | Non comme obstacle; c'est la cible des collisions | Aucune | `game.html:90-98`; `js/engine.js:81-179` | Runtime seulement | `runtime seulement` |

## Property inventory, grouped by what the code really uses

### HTML attributes

- `id` is used for runtime targets, tooltip identity, and exact selection. Proof: `js/input.js:113-140`, `js/game.js:151-164`, `game.html:90-98`.
- `class` is the main gameplay contract for collision and state. Proof: `js/collisions.js:27-43`, `js/engine.js:103-121`.
- `style` is the main way levels encode position and size. Proof: `levels/level0.html:4-21`, `levels/level9.html:4-33`.
- `src` and `alt` are real for `img`. Proof: `game.html:84`, `game.html:192`.
- `href` is read from inserted links, but not used as a gameplay rule. Proof: `js/input.js:75-77`.
- `title` is used in the runtime UI and is valid on normal HTML controls. Proof: `game.html:129`, `game.html:204`.
- `data-*` is only meaningful where the code explicitly reads it, mainly `data-backpack-property` on the Insert buttons. Proof: `game.html:137-143`, `js/input.js:242-247`.

### Position and size CSS

- `left`, `right`, `top`, `bottom`, `width`, `height`, `position`, `z-index` are the core layout coordinates for level objects. Proof: almost every level file, especially `levels/level0.html:4-21`, `levels/level8.html:4-19`, `levels/level9.html:4-33`.
- `min-width` and `min-height` matter for the editor UI and some runtime panels, not for the level physics contract. Proof: `css/main.css:203-223`, `css/main.css:553-560`.

### Appearance

- `background`, `background-image`, `color`, `border`, `border-radius`, `opacity`, `display`, `visibility`, `overflow`, `transform` are all actually used in the runtime styles. Proof: `css/main.css`, `css/hazards.css`, `css/actors.css`, `css/animations.css`.
- `box-shadow`, `float`, `cursor`, `font-size`, `font-family`, and `text-shadow` are also used in the shipped UI, but they are decorative rather than gameplay rules. Proof: `css/main.css:131-143`, `css/main.css:224-238`, `css/actors.css:1-85`.

### Animation

- `animation` is used by the three real motion classes in `css/animations.css:1-32`.
- Available keyframes: `upAndDown`, `upAndDownAlt`, `leftAndRight`.
- Available classes: `move-up-down`, `move-up-down-alt`, `move-left-right`.
- Duration/direction are fixed in CSS (`4s ease-in-out infinite`); there is no per-object JS override in the current code.

## Insert button contract

The buttons in `Insérer` do not create objects themselves. They copy text from the currently captured component or coordinates into `#htmlcommand`.

| Button | Source of truth | Inserted syntax in `Edit` | Depends on | Limits | Invalid / ambiguous cases |
| --- | --- | --- | --- | --- | --- |
| `ID` | `target.id` from the clicked capture target | The raw ID string, e.g. `goal` | Captured element with a non-empty `id` | Disabled if no captured `id` | Empty for anonymous nodes; does not add `#` |
| `CLASS` | `target.className` | The full class string, e.g. `obstacle goal` | Captured element with classes | Disabled if no class exists | Multi-class strings are copied as-is; no quoting or escaping |
| `TAG` | `target.tagName.toLowerCase()` | A wrapper like `<div></div>` or `<p></p>` | Captured element | Disabled only if the tag is missing | Void elements become awkward, e.g. `img` becomes `<img></img>` |
| `CSS` | `#id` if present, else first class, else tag | A selector, e.g. `#goal`, `.obstacle`, or `div` | Captured element | Loses specificity on multi-class nodes | Not a CSS declaration block; it is a selector only |
| `X` | Mouse X from debug-axes capture | `300px` | Debug axes mode, then a click on a capturable target | Disabled without coordinates | Uses click coordinates, not element geometry |
| `Y` | Mouse Y from debug-axes capture | `100px` | Debug axes mode, then a click on a capturable target | Disabled without coordinates | Uses click coordinates, not element geometry |
| `XY` | Mouse X/Y from debug-axes capture | `left: 300px; bottom: 100px;` | Debug axes mode, then a click on a capturable target | Disabled without coordinates | Works only as an inline style fragment; no selector or tag is included |

Notes:

- capture uses `.closest(...)`, so clicking inside nested content gives you the nearest capturable ancestor.
- the buttons are populated only when the backpack snapshot is valid.
- `ID`/`CLASS`/`TAG`/`CSS` require property-inspector capture; `X`/`Y`/`XY` require debug axes capture.

## Security and unsafe content

Do not present these as normal pedagogical objects:

- `<script>`
- inline event attributes such as `onclick`, `onerror`, `onload`, `onmouseover`
- external URLs in `href` or `src`
- active embeds such as `iframe`, `object`, `embed`
- any markup that tries to escape the editor shell or rewrite the UI

Reason:

- `applySandboxCommand` injects raw HTML into `#sandbox` with no sanitization.
- the current guard only rejects obviously incomplete commands; it does not validate safety.

## Recommended beginner palette

- `div`
- `p`
- `span`
- `levelplatform`
- `wall`
- `goal`
- `hint`

## Advanced palette

- `platform`
- `platform-no-bottom`
- `move-up-down`
- `move-up-down-alt`
- `water`
- `lava`
- `deathfield`
- `friend`
- `lava-pillar-left`
- `lava-pillar-right`

## Elements to avoid in the UI

- `script`
- `onclick`, `onerror`, `onload`, and other event attributes
- external `href`/`src`
- runtime-only nodes like `#guy`, `#story`, `#endstory`, `#speech-bubble`, `#restart-button`
- debug/internal controls like `#debug-level-panel`, `#debug-axes-overlay`, `#backpack-actions`

## Ambiguities that remain

- `platform-no-bottom` is named like a special collision object, but there is no dedicated JS collision rule for it.
- `lava` is visually real and officially used, but the killing rule still comes from `deathfield`.
- `CSS` button returns a selector, not a declaration block.
- `TAG` on void elements can generate invalid-looking markup.
- `span` is auto-classed, but `h2-h6` are not specially whitelisted in the capture code.
- runtime component publishing scans only direct children of `.game-window`, so nested decorative children are not surfaced as separate runtime components.
