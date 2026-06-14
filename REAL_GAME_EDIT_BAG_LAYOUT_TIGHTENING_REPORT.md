# REAL_GAME_EDIT_BAG_LAYOUT_TIGHTENING_REPORT

## Goal
Tighten the horizontal layout between the existing `Edit` and `Sac` windows in the real game so there is no dead space between them and the backpack buttons stay inside their panel.

## Cause Of The Central Gap
- The shared command area was still using a grid/flex hybrid inherited from the earlier layout work
- The `Edit` and `Sac` panes kept legacy width constraints that could leave excess visible space inside the row
- The layout was not forcing both panes to fill their grid cells cleanly

## Cause Of The Button Overflow
- The backpack button row was not sufficiently constrained inside the `Sac` pane
- Right-aligned wrapping and loose width limits could push the button set too far toward the right edge when the panel became narrow

## Rules Adjusted

### Geometry
- Kept the existing resize behavior
- Kept the split separator between `Edit` and `Sac`
- Ensured both panes fill the shared row cleanly
- Removed legacy width behavior that could leave an empty visual band

### Backpack Buttons
- Kept the action buttons inside the `Sac` pane
- Enabled wrapping
- Added max-width and box sizing constraints so the row stays within the panel
- Switched the action row alignment to a left-flowing wrap so the buttons reflow more naturally in narrow space

## Files Modified
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\css\main.css`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\edit-bag-resizer.js`

## Validation

### Static checks
- `node --check js/edit-bag-resizer.js`
- `node --check js/input.js`
- `node --check js/game.js`

### Layout intent validated
- `Edit` still resizes horizontally through the dedicated divider
- `Sac` now wraps its buttons instead of letting them overflow to the right
- The real-game hotkeys and gameplay code were not touched

### Browser validation
- Full interactive browser verification of the new layout tightening could not be re-run from the available automation tools in this environment

## Git State
- Working tree is dirty
- No commit was created
