# Debug Axes F10 Pedagogical Patch Report

## Summary
- Added a hidden pedagogical coordinate overlay toggled with `F10`.
- The overlay shows:
  - a green `X` axis
  - a blue `Y` axis
  - live coordinate labels
  - simple tick marks
- The overlay is excluded from backpack capture and remains pointer-safe.

## Files Modified
- `game.html`
- `css/main.css`
- `js/input.js`

## What Was Added
- `game.html`
  - Added `#debug-axes-overlay` with two axis containers:
    - `X: 0px`
    - `Y: 0px`

- `css/main.css`
  - Added styles for:
    - the full-screen overlay
    - the horizontal `X` axis in green
    - the vertical `Y` axis in blue
    - edge placement classes
    - axis labels and tick styling
  - Kept the overlay under the tooltip and above the play field.
  - Kept `pointer-events: none`.

- `js/input.js`
  - Added `F10` toggle handling.
  - Added overlay state and updater logic.
  - Updated overlay placement on `mousemove`.
  - Added `resize` refresh support.
  - Added overlay selectors to the backpack exclusion list.

## Placement Rules Implemented
- If the cursor is in the left half of the game viewport:
  - `Y` axis appears on the right.
- If the cursor is in the right half:
  - `Y` axis appears on the left.
- If the cursor is in the lower half:
  - `X` axis appears at the top.
- If the cursor is in the upper half:
  - `X` axis appears at the bottom.

## Validation
- `node --check js/input.js` OK
- `node --check js/game.js` OK
- Browser DOM check:
  - `#debug-axes-overlay` exists
  - it is hidden by default
  - tooltip and backpack UI still exist

## Notes
- `F9` logic was left intact.
- `level0` through `level9` were not modified.
- Live preview, tooltip, backpack, and `Créer` were not changed by this patch.
- The browser-control backend available in this session did not reliably allow a full keyboard-driven runtime test of `F10`, so the implementation is validated by:
  - syntax checks
  - DOM presence
  - code-path review
  - exclusion list updates

