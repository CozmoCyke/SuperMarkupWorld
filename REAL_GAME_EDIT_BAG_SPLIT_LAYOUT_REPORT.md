# REAL_GAME_EDIT_BAG_SPLIT_LAYOUT_REPORT

## Goal
Stabilize the real-game runtime so the shared command area is split into two side-by-side windows:

- `Edit` on the left
- `Sac` on the right
- a draggable splitter between them
- `F12` hides the whole command area and restores it without losing content
- the `Créer` button is removed from the real game UI

## What Changed

### `game.html`
- Replaced the single command block with a shared `command-window` layout containing:
  - `section.edit-window`
  - `.command-splitter`
  - `aside.bag-window`
- Renamed the visible title to `Edit`
- Removed the `Créer` button from the real runtime UI
- Kept the `htmlcommand` textarea as the same editing surface

### `css/main.css`
- Added the horizontal flex layout for the shared command area
- Added sizing rules for:
  - `.edit-window`
  - `.bag-window`
  - `.command-splitter`
- Added vertical-resize-only behavior for `#htmlcommand`
- Added the `body.edit-hidden` / `.command-window.is-edit-hidden` hide rule
- Added the bag header and backpack action alignment rules

### `js/input.js`
- Added the split-window state and persistence:
  - `commandWindowSplitRatio`
  - `commandWindowSplitStorageKey`
  - drag handling for the splitter
- Added `F12` handling that toggles the whole command window
- Re-applies the split ratio after resize and after re-showing the window
- Keeps the same `htmlcommand` editor as the single source of edit text

### `js/game.js`
- Keeps the `debugPreview` bridge strictly behind the debug gate
- Continues to publish runtime components and apply preview drafts only in debug preview mode
- The visible `Edit` label in the debug bridge remains confined to the debug path

## Runtime Behavior

- `F12` now toggles the entire `command-window`
- Hiding the window does not clear the textarea value
- Re-showing the window restores the same content and split ratio
- The split between `Edit` and `Sac` is stored in localStorage so the layout is stable
- `F9`, `F10`, `F11`, live preview, level selection, and the POC bridge remain in place

## Validation

### Static checks completed
- `node --check js/input.js`
- `node --check js/game.js`

### Source audit completed
- Confirmed the `command-window` now contains `Edit` and `Sac` in the real runtime markup
- Confirmed the `Créer` button is gone from `game.html`
- Confirmed the `F12` toggle is handled in `js/input.js`
- Confirmed the debug preview bridge in `js/game.js` remains guarded by `debugPreview` / equivalent debug-only signals

### Browser validation
- Full visual browser interaction could not be re-run from this environment with the available automation tools

## Files Modified

- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\css\main.css`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\input.js`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\game.js`

## Git State

- Working tree is dirty
- This checkpoint was made without creating a commit
- The repository already contains additional unrelated modifications outside this split-layout work

## Notes

- The real game runtime now owns the `Edit + Sac` layout.
- The POC benefits from the same runtime because it renders the real game.
- No level file content was edited for this checkpoint.
