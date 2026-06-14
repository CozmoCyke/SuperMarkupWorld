# REAL_GAME_EDIT_BAG_SAFE_RESIZER_REPORT

## Goal
Add only the horizontal resize behavior between the existing `Edit` and `Sac` windows, without touching the game runtime handlers.

## Structure Reused
- Existing `Edit` window: `section.edit-window`
- Existing `Sac` window: `aside.bag-window`
- New divider only: `div.edit-bag-divider`
- Shared container: `div.command-window`

## Files Modified
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\css\main.css`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\edit-bag-resizer.js`

## Module Isolated
The resize logic lives in a new dedicated module:

- `js/edit-bag-resizer.js`

It:
- locates the existing `command-window`, `edit-window`, `bag-window`, and divider
- uses `pointerdown` on the divider only
- uses `setPointerCapture()` on the divider
- installs `pointermove` / `pointerup` / `pointercancel` only during an active drag
- updates only the `--edit-bag-edit-width` CSS variable on the shared container
- keeps the runtime hotkeys and gameplay handlers untouched

## Limits
- Minimum `Edit` width: about `320px`
- Minimum `Sac` width: about `220px`
- Maximum `Edit` width: `availableWidth - minBagWidth - dividerWidth`
- The total width of the shared area stays fixed
- No level files were edited

## CSS Layout
- `.command-window` now uses CSS Grid
- `Edit` and `Sac` stay on the same row
- `.edit-bag-divider` gets `cursor: col-resize`
- `body.edit-hidden` still hides the whole command area for `F12`

## Pointer Capture
- The separator captures the pointer during drag
- The drag is released on `pointerup` or `pointercancel`
- The module does not register any keyboard listener

## Validation

### Static checks
- `node --check js/edit-bag-resizer.js`
- `node --check js/input.js`
- `node --check js/game.js`

### Runtime confinement
- `js/input.js` was not modified for this task
- `js/game.js` was not modified for this task
- The `F9`, `F10`, `F11`, and `F12` handlers remain in the runtime as they were before this step
- The POC bridge remains untouched

### Browser validation
- Full interactive browser validation of the drag could not be re-run from the available automation tools in this environment

## Git State
- Working tree is dirty
- No commit was created
