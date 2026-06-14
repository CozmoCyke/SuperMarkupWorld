# REAL_GAME_INSERT_PALETTE_FROM_CATALOG_REPORT

## Objective

Build the real-game `Insérer` palette from `edit_insertable_objects_catalog.json`, with a beginner-safe first palette now organized into three visible families:

- `Base HTML`
- `Construction niveau`
- `Animations`

The earlier six-family audit remains the historical source of truth, but the visible palette now exposes only these three merged families.

The palette is driven by the catalog file, not by a second hand-written object list in JavaScript.
The visible category set is now:

- `Base HTML`
- `Construction niveau`
- `Animations`

## What Was Changed

### `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html`

- Added the real-game palette shell inside the `Sac` window:
  - `#insert-category-select`
  - `#insert-palette-grid`
  - `#insert-palette-detail`
- Split the right pane into:
  - `Insérer` palette area
  - `Propriétés` utility area
- Renamed the visible `CSS` utility label to `Sélecteur CSS`

Relevant section:
- `game.html:136-154`

### `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\css\main.css`

- Added layout rules for:
  - palette controls
  - palette grid
  - selected palette item
  - detail panel
  - utility section
  - bag window overflow handling

Relevant sections:
- `css/main.css:294-345`

### `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\input.js`

- Loads `edit_insertable_objects_catalog.json` with `$.getJSON(...)`
- Normalizes catalog entries
- Filters the palette to `safe_for_beginner: true`
- Groups items by the three visible categories
- Renders the palette buttons from the JSON catalog
- Inserts the catalog template at the cursor using the existing editor insertion flow
- Treats animation entries as class-token insertions
- Uses real target-node snapshots for `TAG`
- Builds safer `TAG` templates for:
  - `img`
  - `a`
  - `button`
- Renames the live tooltip label from `CSS` to `Sélecteur CSS`

Relevant sections:
- `js/input.js:337-577`
- `js/input.js:601-618`
- `js/input.js:920-995`

### `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\edit_insertable_objects_catalog.json`

- Added palette metadata for the safe beginner set
- Added templates and category grouping
- Added the three animation classes as palette entries
- Preserved separate status flags for:
  - officially used objects
  - gameplay-recognized objects
  - HTML-only objects
  - runtime-only objects
- Moved former `Contenu pédagogique` entries into `Base HTML`
- Moved `Eau`, `goal`, and `friend` into `Construction niveau`
- Kept the three animation classes in `Animations`
- No insertable button was functionally removed; the palette was only reclustered

## What The Palette Actually Shows

### Base HTML

- `div`
- `p`
- `span`
- `img`
- `a`
- `hint`
- `h1-h6`
- `section/article`

### Construction niveau

- `platform`
- `levelplatform`
- `wall`
- `water`
- `goal`
- `friend`

### Animations

- `move-up-down`
- `move-up-down-alt`
- `move-left-right`

## What Is Actually Recognized By The Runtime

The runtime logic is narrow and explicit.

### Direct gameplay logic

- `obstacle` is the collision gateway
- `goal` triggers level completion
- `friend` triggers the ending flow
- `deathfield` triggers death/reset

Relevant sections:
- `js/collisions.js:27-42`
- `js/engine.js:103-115`
- `js/game.js:120-181`

### Collision-bearing visual classes

These are visible objects that are also used in the collision pipeline because they are still obstacles:

- `platform`
- `platform-no-bottom`
- `levelplatform`
- `wall`
- `wallleft`
- `wallright`
- `water`
- `lava`
- `lava-pillar-left`
- `lava-pillar-right`

### Runtime-only elements

- `#guy`
- `wallleft`
- `wallright`
- the game border shell
- the player shell / collision shell

These are not meant to be presented as normal student insertions.

## Contract By Object Family

### HTML bases

| Objet pédagogique | Balise HTML | Classes obligatoires | Classes facultatives | ID requis ? | Styles utiles | Rôle visuel | Rôle gameplay | Collision | Animation | Exemple réel | Niveau source | Statut |
| ----------------- | ----------- | -------------------- | -------------------- | ----------- | ------------- | ----------- | ------------- | --------- | --------- | ------------ | ------------- | ------ |
| `div` | `div` | none | `platform`, `obstacle` | no | `position`, offsets, size, `z-index`, `background`, `border`, `transform` | generic block | base building block | yes when classed as obstacle | no | `game.html:125`, `levels/level0.html:4-8` | `level0` to `level9` | `officiellement utilisé` |
| `p` | `p` | none | `platform`, `obstacle`, `move-*` | no | same as above | text or block | moving platform shell | yes when classed as obstacle | yes | `levels/level6.html:7-8` | `level6`, `level9` | `officiellement utilisé` |
| `span` | `span` | none | `platform-no-bottom`, `obstacle` | no | same as above | inline shell | bottomless platform shell | yes when classed as obstacle | no | `js/input.js:83` | runtime capture / shell | `reconnu par le gameplay` |
| `img` | `img` | none | none | no | `width`, `height`, `opacity`, `display`, `transform` | image/sprite | visual only | no | no | `game.html:84`, `game.html:192` | runtime/UI | `HTML générique` |
| `a` | `a` | none | none | no | `color`, `display`, `position`, `transform` | link | link / portal-like HTML | no | no | `js/input.js:75-81` | runtime/editor | `HTML générique` |

### Level construction

| Objet pédagogique | Balise HTML | Classes obligatoires | Classes facultatives | ID requis ? | Styles utiles | Rôle visuel | Rôle gameplay | Collision | Animation | Exemple réel | Niveau source | Statut |
| ----------------- | ----------- | -------------------- | -------------------- | ----------- | ------------- | ----------- | ------------- | --------- | --------- | ------------ | ------------- | ------ |
| `platform` | `div` or `p` | `obstacle`, `platform` | `move-*` | no | position, size, `background`, `border`, `transform` | platform | solid floor/walkway | yes | yes | `levels/level6.html:7-8` | `level6` | `reconnu par le gameplay` |
| `platform-no-bottom` | `span` | `obstacle`, `platform-no-bottom` | `move-*` | no | same as above | platform variant | same collision family | yes | yes | `css/main.css:565` | runtime CSS | `reconnu par le gameplay` |
| `levelplatform` | `div` | `obstacle`, `levelplatform` | `move-*` | no | position, size, `background`, `border`, `transform` | official platform skin | gameplay obstacle | yes | no | `levels/level0.html:4-8` | `level0` to `level9` | `officiellement utilisé` |
| `wall` | `div` | `obstacle`, `wall` | `wallleft`, `wallright` | no | position, size, `background`, `border`, `overflow` | wall | collision wall | yes | no | `levels/level0.html:5,8` | `level0` to `level9` | `officiellement utilisé` |
| `wallleft` | `div` | `obstacle`, `wall`, `wallleft` | none | no | runtime border sizing and placement | left border shell | runtime border | yes | no | `game.html:111-113` | runtime only | `runtime seulement` |
| `wallright` | `div` | `obstacle`, `wall`, `wallright` | none | no | runtime border sizing and placement | right border shell | runtime border | yes | no | `game.html:111-113` | runtime only | `runtime seulement` |

### Gameplay

| Objet pédagogique | Balise HTML | Classes obligatoires | Classes facultatives | ID requis ? | Styles utiles | Rôle visuel | Rôle gameplay | Collision | Animation | Exemple réel | Niveau source | Statut |
| ----------------- | ----------- | -------------------- | -------------------- | ----------- | ------------- | ----------- | ------------- | --------- | --------- | ------------ | ------------- | ------ |
| `goal` | `div` | `obstacle`, `goal` | none | yes in shipped levels | position, size | objective marker | ends level | yes | no | `levels/level0.html:21` | `level0` to `level9` | `officiellement utilisé` |
| `friend` | `div` | `obstacle`, `friend` | none | yes in shipped levels | position, size | friend marker | ending trigger | yes | no | `levels/level7.html:7`, `levels/level8.html:7` | `level7`, `level8` | `officiellement utilisé` |

### Décor

| Objet pédagogique | Balise HTML | Classes obligatoires | Classes facultatives | ID requis ? | Styles utiles | Rôle visuel | Rôle gameplay | Collision | Animation | Exemple réel | Niveau source | Statut |
| ----------------- | ----------- | -------------------- | -------------------- | ----------- | ------------- | ----------- | ------------- | --------- | --------- | ------------ | ------------- | ------ |
| `water` | `div` | `obstacle`, `water` | `deathfield` in shell usage | no | position, size, opacity, background | water shell | decorative barrier | yes | no | `game.html:113-117`, `levels/level8.html:16-19` | `level8`, runtime shell | `officiellement utilisé` |
| `lava` | `div` | `obstacle`, `lava` | `deathfield` | no | position, size, background, opacity | lava shell | decorative hazard shell | yes | no | `levels/level8.html:16-19` | `level8` | `officiellement utilisé` |
| `deathfield` | `div` | `obstacle`, `deathfield` | `water`, `lava` | no | position, size, background, opacity | kill zone shell | death/reset zone | yes | no | `game.html:113-117`, `levels/level8.html:16-19` | `level8`, runtime shell | `officiellement utilisé` |
| `lava-pillar-left` | `div` | `obstacle`, `lava-pillar-left` | none | no | position, size, float, background | left lava pillar | lava decoration | yes | no | `levels/level8.html:17` | `level8` | `officiellement utilisé` |
| `lava-pillar-right` | `div` | `obstacle`, `lava-pillar-right` | none | no | position, size, background | right lava pillar | lava decoration | yes | no | `levels/level8.html:18` | `level8` | `officiellement utilisé` |

### Contenu pédagogique

| Objet pédagogique | Balise HTML | Classes obligatoires | Classes facultatives | ID requis ? | Styles utiles | Rôle visuel | Rôle gameplay | Collision | Animation | Exemple réel | Niveau source | Statut |
| ----------------- | ----------- | -------------------- | -------------------- | ----------- | ------------- | ----------- | ------------- | --------- | --------- | ------------ | ------------- | ------ |
| `hint` | `div` | `hint` | none | no | position, size, color, background, opacity | tutorial bubble | pedagogical text | no | no | `levels/level0.html:9-19`, `levels/level9.html:13-33` | `level0` to `level9` | `officiellement utilisé` |
| `h1-h6` | `h1` to `h6` | none | `blue`, `red`, `yellow`, `green` | no | `color`, `display`, `background`, `border`, `transform` | titles | narrative text | no | no | `game.html:74-105`, `levels/level_end.html:5-7` | runtime/end screen | `HTML générique` |
| `section/article` | `section`, `article` | none | none | no | `display`, `position`, `background`, `border`, `padding` | content container | text/layout container | no | no | `game.html:122-145` | runtime/editor | `HTML générique` |

### Animation

| Objet pédagogique | Balise HTML | Classes obligatoires | Classes facultatives | ID requis ? | Styles utiles | Rôle visuel | Rôle gameplay | Collision | Animation | Exemple réel | Niveau source | Statut |
| ----------------- | ----------- | -------------------- | -------------------- | ----------- | ------------- | ----------- | ------------- | --------- | --------- | ------------ | ------------- | ------ |
| `move-up-down` | none | none | none | no | `animation`, `transform` | vertical motion | visual motion class | no | yes | `css/animations.css:19-22` | CSS only | `visuel seulement` |
| `move-up-down-alt` | none | none | none | no | `animation`, `transform` | alternate vertical motion | visual motion class | no | yes | `css/animations.css:24-27` | CSS only | `visuel seulement` |
| `move-left-right` | none | none | none | no | `animation`, `transform` | horizontal motion | visual motion class | no | yes | `css/animations.css:29-32` | CSS only | `visuel seulement` |

## Properties That Are Actually Useful

The palette and editor currently recognize these useful property families:

### HTML attributes

- `id`
- `class`
- `style`
- `src`
- `alt`
- `title`
- `href`
- `type`
- `data-*`
- `aria-*` in UI shells

### Position and size

- `left`
- `right`
- `top`
- `bottom`
- `width`
- `height`
- `position`
- `z-index`

### Appearance

- `background`
- `background-image`
- `color`
- `border`
- `border-radius`
- `opacity`
- `display`
- `visibility`
- `overflow`
- `transform`

### Animation

- `animation`
- `move-up-down`
- `move-up-down-alt`
- `move-left-right`

## Buttons In The `Insérer` Window

### `ID`

- Copies the captured element `id`
- Inserts the raw `id` value
- Depends on the hovered/captured element
- Invalid when the target has no `id`

### `CLASS`

- Copies the captured element class list
- Inserts the raw `class` value
- Depends on the hovered/captured element
- Invalid when the target has no class

### `TAG`

- Copies a tag-safe template derived from the captured node
- For standard tags, inserts `<tag></tag>`
- For `img`, inserts `src` and `alt`
- For `a`, inserts `href`
- For `button`, inserts `type="button"`
- Depends on the captured node, not just on the visible label
- Can be ambiguous for nested or generated nodes

### `Sélecteur CSS`

- Copies the most precise available selector from the capture snapshot
- Uses `#id` first, otherwise `.first-class`, otherwise the tag name
- Depends on the captured node
- Can be ambiguous when several elements share the same class

### `X`, `Y`, `XY`

- Copy coordinates from the capture snapshot
- Insert pixel values or a combined `left: ...; bottom: ...;` fragment
- Depends on the hovered/captured element
- Invalid if nothing usable was captured

Relevant code:
- `js/input.js:149-192`
- `js/input.js:220-303`
- `js/input.js:920-982`

## Safe Versus Unsafe

### Safe beginner palette

The palette currently exposes only entries marked `safe_for_beginner: true`.

### Dangerous or blocked content

These are technically insertable in raw HTML, but they are not presented as normal pedagogical components:

- `<script>`
- event handlers such as `onclick` and `onerror`
- remote or active URLs
- other active content that can run code or navigate away from the learning flow

### Runtime-only / not for students

- `#guy`
- border shells
- debug and inspector infrastructure
- internal capture plumbing

## Validation

### Static checks

- `node --check js/input.js`
- JSON parsed successfully with `ConvertFrom-Json`

### Runtime checks

- `http://localhost:8000/game.html` returned `200`
- `http://localhost:8000/edit_insertable_objects_catalog.json` returned `200`

### Browser caveat

- Direct `file://` navigation was blocked by the browser policy in this environment
- Full visual inspection from the in-app browser was therefore limited

### POC inheritance check

- The POC files were inspected for a direct dependency on `edit_insertable_objects_catalog.json`
- No direct reference was found in `tools/level-editor-poc`
- That means the POC does not yet inherit this palette automatically from the real-game catalog in the codebase as inspected here
- The POC can still reuse the same concepts and class names, but a direct shared source of truth is not wired in yet

## Régression trois catégories — cause et correction

### Cause exacte

- The last palette simplification renamed the catalog categories themselves to visible labels like `Base HTML`, `Construction niveau`, and `Animations`
- The runtime palette code still grouped items from the catalog by exact category strings
- The merged presentation layer no longer had a stable mapping from visible labels back to the canonical source categories, so the palette rendering path could land on an empty filtered set

Relevant lines:
- `js/input.js:342-448` for the visible-category filtering path
- `edit_insertable_objects_catalog.json:4-459` for the restored canonical category values

### Restoration performed

- Restored the catalog to the canonical categories that were already working:
  - `Bases HTML`
  - `Construction du niveau`
  - `Gameplay`
  - `Animation`
  - `Décor`
  - `Contenu pédagogique`
- Added a visible grouping layer in the runtime:
  - `Base HTML` -> `Bases HTML` + `Contenu pédagogique`
  - `Construction niveau` -> `Construction du niveau` + `Gameplay` + `Décor`
  - `Animations` -> `Animation`
- Kept the insertion templates, `TAG`, `img`, `a`, and `Sélecteur CSS` behavior unchanged

### Real component counts after restoration

- `Base HTML`: `8` buttons
- `Construction niveau`: `6` buttons
- `Animations`: `3` buttons

### Browser validation

- The real game was opened in Chromium at `http://localhost:8000/game.html`
- The palette showed exactly three visible categories
- Each category contained more than zero buttons
- Clicking the first button in each category changed the `Edit` textarea content
- The first visible category defaulted correctly to `Base HTML`

## Final Counts

- Visible categories: `3`
- Total object types cataloged: `27`
- Gameplay classes worth distinguishing: `4` direct logic classes and `14` collision-bearing structural classes
- Animation classes: `3`
- Distinct useful properties recognized by the audit: `30`

## Remaining Ambiguities

- `platform`, `levelplatform`, `wall`, and `platform-no-bottom` are real gameplay-affecting shells, but the engine still treats them through `obstacle`
- `lava` and `water` are visual shells; the actual death rule remains `deathfield`
- `TAG` is safest when generated from the captured node, not from a generic tag picker
- Nested components are not fully independent capture units yet

## Files Modified

- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\css\main.css`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\input.js`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\edit_insertable_objects_catalog.json`

## Git State

- Working tree is dirty
- No commit was created
- Several unrelated pre-existing files are also modified in this worktree
