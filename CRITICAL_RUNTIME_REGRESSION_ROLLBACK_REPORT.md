# CRITICAL_RUNTIME_REGRESSION_ROLLBACK_REPORT

## Situation
The last `Edit + Sac + splitter` refactor introduced a runtime regression and had to be rolled back before any further work.

## What Was Rolled Back

### `game.html`
- Removed the new splitter element from the shared command area
- Kept the previously validated `Edit` title and `Sac` panel
- Kept the existing `htmlcommand` editor surface

### `css/main.css`
- Removed the splitter-specific presentation rules
- Removed the drag-cursor / split-state styling
- Kept the validated runtime styling for:
  - `Edit`
  - `Sac`
  - live preview / tooltip / debug overlays

### `js/input.js`
- Removed the splitter state and persistence plumbing
- Removed the splitter drag handlers
- Removed the splitter event listeners
- Kept the validated runtime features:
  - `F9`
  - `F10`
  - `F11`
  - `F12`
  - `Edit` visibility toggle
  - component backpack bridge
  - live preview

### `js/game.js`
- No rollback change was needed in this pass
- The debug-preview bridge remains guarded behind `debugPreview` / equivalent debug-only signals

## Cause Of The Regression
- The only new runtime layer added immediately before the failure was the splitter implementation
- The broken behavior matched that addition:
  - visible resize cursor with no working resize
  - browser default function-key behavior instead of runtime hotkeys
  - missing level components / gameplay rendering
- In this environment I confirmed the new splitter code was present and removed it, but I could not capture a browser console trace here

## Validation Performed

### Static validation
- `node --check js/input.js`
- `node --check js/game.js`

### Source audit
- Confirmed the splitter-specific hunks were removed from:
  - `game.html`
  - `css/main.css`
  - `js/input.js`
- Confirmed the following remained present:
  - `Edit`
  - `Sac`
  - `htmlcommand`
  - `F12` toggle logic
  - `F9` / `F10` / `F11` handlers
  - debug-preview bridge in `js/game.js`

### Browser validation
- A full visual/browser console validation could not be completed from the available automation tools in this environment
- The rollback therefore stops at restoring the previous runtime structure and preserving the earlier validated bridge features

## Preserved
- `F9` menu and level combobox
- `Level Editor POC` button
- `F10` coordinate tracking fix
- `F10 + F11` coexistence fix
- `pointer-events: none` on debug overlays
- validated `F12` toggle behavior
- the existing `Sac évolué → Edit → runtime → export` bridge
- the POC bridge and debug-preview confinement

## Git State
- Working tree remains dirty
- No commit was created

## Files Modified In This Rollback
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\game.html`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\css\main.css`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\js\input.js`
- `C:\dev\SuperMarkupWorld\IlMondoDelMarkup_local\CRITICAL_RUNTIME_REGRESSION_ROLLBACK_REPORT.md`
