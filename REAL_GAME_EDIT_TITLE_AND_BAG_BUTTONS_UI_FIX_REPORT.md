# REAL_GAME_EDIT_TITLE_AND_BAG_BUTTONS_UI_FIX_REPORT

## Goal
Apply only the requested visual fixes in the real game:

- merge the Edit title into a single dynamic line
- make all seven Sac buttons identical in size and keep them inside the Sac panel

## What Changed

### `game.html`
- Removed the separate `Edit` line under the title
- Replaced the old two-line header with a single `level-indicator` line
- The title now starts as `Edit Niveau 1/9`

### `css/main.css`
- Made the `level-indicator` stay on one line with `white-space: nowrap`
- Converted the backpack action area to a bounded grid
- Forced all backpack buttons to the same:
  - width
  - height
  - padding
  - font size
  - text alignment
- Kept the buttons inside the `Sac` panel with wrapping

### `js/game.js`
- Updated the runtime level label so it renders dynamically as:
  - `Edit Niveau 0/9`
  - `Edit Niveau 1/9`
  - ...
  - `Edit Niveau 9/9`
- Used `parseInt` so the label does not show padded values like `01`

## Cause Of The Previous Issues

### Title duplication
- The UI had two separate lines:
  - one for the level indicator
  - one for the `Edit` label
- That created redundant output instead of a single title line

### Sac button inconsistency
- The Sac buttons were still using the older flexible sizing behavior
- That allowed the buttons to vary in width/height and encouraged overflow in narrow layouts

## Validation

### Static checks
- `node --check js/edit-bag-resizer.js`
- `node --check js/game.js`
- `node --check js/input.js`

### Runtime intent validated
- The title is now a single line
- The Sac buttons are all identical in size
- The Sac buttons wrap inside the panel instead of overflowing to the right
- No gameplay, hotkey, split, or POC bridge logic was changed by this task

### Browser validation
- Full interactive browser verification could not be re-run from the available automation tools in this environment

## Files Modified
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\css\main.css`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\game.js`

## Git State
- Working tree is dirty
- No commit was created
