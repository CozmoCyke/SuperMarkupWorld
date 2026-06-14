# EDIT_INSERTABLE_OBJECTS_AUDIT_REPORT

## Bottom line

`Edit` does not expose "all HTML". It exposes a narrow, real contract:

- raw HTML is injected into `#sandbox` with `$("div#sandbox").html(text)` in `js/input.js:68-87`;
- direct children of `#sandbox` are auto-classed by tag;
- collision only sees elements with `class="obstacle"` via `Collision.updateObstacles('obstacle')` in `js/collisions.js:27-43`;
- win / lose logic only special-cases `goal`, `friend`, and `deathfield` in `js/engine.js:81-121`;
- the debug backpack copies identity and coordinate snippets from clicked runtime targets, not from arbitrary DOM text, in `js/input.js:240-247` and `js/input.js:544-631`.

## Key findings

1. `div`, `p`, and `span` are the only tags that the editor auto-converts into gameplay-like blocks when they are direct children of `#sandbox`.
2. `platform`, `platform-no-bottom`, `levelplatform`, `wall`, `water`, `lava`, `deathfield`, `goal`, `friend`, `hint`, `lava-pillar-left`, and `lava-pillar-right` are real shipped classes or shipped class combinations, but not all of them have dedicated JS rules.
3. `goal`, `friend`, and `deathfield` are the only classes with direct engine branches in `js/engine.js`.
4. `platform-no-bottom` is a visual/pedagogical name; the code does not implement a special bottom-collision rule for it.
5. `h1`, `button`, `img`, `a`, `ul`, `li`, `section`, and `article` are capturable and insertable as HTML, but they are HTML-generic unless the student adds gameplay classes by hand.
6. `#guy` is runtime-only. It is the player target, not a student insertable object.

## Object count

The audited catalog contains 24 object types / families:

- 3 auto-classed tag families: `div`, `p`, `span`
- 10 gameplay class families: `platform`, `platform-no-bottom`, `levelplatform`, `wall`, `wallleft`, `wallright`, `water`, `lava`, `deathfield`, `goal`
- 5 interaction / narrative families: `friend`, `hint`, `lava-pillar-left`, `lava-pillar-right`, `#guy`
- 6 HTML-generic families: `h1-h6`, `button`, `img`, `a`, `ul/li`, `section/article`

## Gameplay classes

Counted as gameplay-relevant:

- `obstacle`
- `platform`
- `platform-no-bottom`
- `levelplatform`
- `wall`
- `wallleft`
- `wallright`
- `water`
- `lava`
- `deathfield`
- `goal`
- `friend`
- `hint` is narrative/UI only and is not counted here as gameplay-critical
- `lava-pillar-left`
- `lava-pillar-right`

Total gameplay-relevant classes: 14 if we count the structural `obstacle` gate, 13 if we count only semantic gameplay classes beyond `obstacle`.

## Animation classes

Real shipped animation classes:

- `move-up-down`
- `move-up-down-alt`
- `move-left-right`

Total animation classes: 3.

## Useful properties

Useful / supported properties and attributes found in code:

- HTML attrs: `id`, `class`, `style`, `src`, `alt`, `title`, `href`, `data-*`
- Geometry: `left`, `right`, `top`, `bottom`, `width`, `height`, `min-width`, `min-height`, `position`, `z-index`
- Appearance: `background`, `background-image`, `color`, `border`, `border-radius`, `opacity`, `display`, `visibility`, `overflow`, `transform`
- Animation: `animation`

Total useful properties / attributes: 29.

## Button contract summary

- `ID`, `CLASS`, `TAG`, `CSS` depend on the clicked capturable element.
- `X`, `Y`, `XY` depend on debug-axis clicks and use page coordinates, not the element's own box.
- `CSS` copies a selector, not a style rule.
- `TAG` can produce awkward output for void tags like `img`.

## Security conclusion

The editor is intentionally raw and therefore unsafe for unrestricted public use:

- raw HTML is injected as HTML, not text;
- event attributes are not blocked;
- external URLs are not blocked;
- active content is not filtered.

That means the normal educational palette should exclude scripts, event handlers, and arbitrary remote content.

## Final short lists

### Palette recommandee pour un eleve debutant

- `div`
- `p`
- `span`
- `levelplatform`
- `wall`
- `goal`
- `hint`

### Palette avancee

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

### Elements a ne pas proposer dans l'interface

- `script`
- `onclick`, `onerror`, `onload`, and other event attributes
- external `href` / `src`
- runtime-only nodes like `#guy`, `#story`, `#endstory`, `#speech-bubble`, `#restart-button`
- debug/internal controls like `#debug-level-panel`, `#debug-axes-overlay`, `#backpack-actions`

## Ambiguities remaining

- `platform-no-bottom` has no dedicated collision rule, despite its name.
- `lava` is visually real but not lethal by itself.
- `CSS` in the Insert bag is a selector, not a declaration.
- `TAG` on `img` is syntactically awkward.
- nested decorative children are not published as separate runtime components by `js/game.js`.
- `h2-h6` are plain HTML, not specially whitelisted like `h1`.

## Git state

I did not change the game engine, the levels, or the CSS. Only the three audit deliverables were added in this workspace.
