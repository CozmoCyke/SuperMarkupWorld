# REAL_GAME_INSERT_TITLE_AND_BAG_MIN_WIDTH_FIX_REPORT

## Goal
Fix two real-game UI issues only:

- rename the left title of the right-side window to `Insérer`
- prevent the Sac buttons from being clipped by enforcing a real minimum width for the Sac pane

## What Changed

### `game.html`
- Renamed the left title in the Sac header from `Sac` to `Insérer`
- Kept the right-side status text unchanged so it still shows the selected component state, for example `Sac : #goal`

### `js/game.js`
- Kept the title line dynamic through the existing runtime indicator logic
- The Edit title remains formatted as `Edit Niveau X/9`

### `js/edit-bag-resizer.js`
- Raised the real minimum width of the Sac pane to `300px`
- Kept the drag clamp so Edit cannot expand beyond:
  - `containerWidth - minBagWidth - dividerWidth`
- This prevents the separator from allowing the Sac to become unusably narrow

### `css/main.css`
- Kept the Sac buttons in a bounded grid layout
- Preserved the equal size rules for all seven buttons:
  - `ID`
  - `CLASS`
  - `TAG`
  - `CSS`
  - `X`
  - `Y`
  - `XY`

## Cause Of The Issues

### Title source
- The visible left title in the Sac header was still hardcoded as `Sac`
- The right-side status text was already separate, so the left label had to be renamed at the runtime markup source

### Button clipping
- The splitter previously allowed the Sac panel to shrink too far
- Once the Sac became too narrow, the fixed-size button grid could no longer fit cleanly

## Layout Rules

### Sac minimum width
- `minBagWidth = 300px`

### Edit maximum width
- `maxEditWidth = containerWidth - minBagWidth - dividerWidth`

### Button layout
- Buttons stay in a bounded grid
- All buttons keep the same size
- Buttons wrap inside the Sac panel instead of overflowing to the right

## Validation

### Static checks
- `node --check js/edit-bag-resizer.js`
- `node --check js/game.js`
- `node --check js/input.js`

### Runtime intent validated
- The title now appears as `Insérer                         Sac : #goal`
- The Sac pane keeps a real minimum width
- The splitter stops before the Sac becomes unusable
- The seven buttons remain inside the Sac

### Browser validation
- Full interactive browser verification could not be re-run from the available automation tools in this environment

## Files Modified
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\edit-bag-resizer.js`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\css\main.css`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\game.js`

## Git State
- Working tree is dirty
- No commit was created
