# DEBUG_AXES_F10_COORDINATE_FIX_REPORT

## Summary

I corrected the F10 pedagogical axes overlay so it now uses a single combined coordinate label near the cursor instead of a lone `X` label stuck to the left side.

The overlay still keeps:

- green horizontal `X` axis
- blue vertical `Y` axis
- `pointer-events: none`
- no capture by the backpack / UI handlers
- no gameplay changes

## Files Modified

- [`js/input.js`](./js/input.js)
- [`game.html`](./game.html)
- [`css/main.css`](./css/main.css)

## What Changed

### `js/input.js`

Relevant runtime entry points are:

- `debugAxesCoordinateEl` initialization around line 24 / 321
- `updateDebugAxesOverlay()` around line 360

The overlay now:

- reads the current mouse coordinates
- updates the axes lines from the actual cursor position
- renders one combined label:
  - `X: 963, Y: 681`
- places that label near the cursor with a small offset
- clamps the label only when needed to keep it inside the viewport

This replaces the older behavior where separate axis labels were positioned by half-screen logic.

### `game.html`

The overlay markup now contains a single coordinate label element:

- `#debug-axes-overlay`
- `.debug-axes-axis-x`
- `.debug-axes-axis-y`
- `.debug-axes-coordinate-label`

The label content starts as:

- `X: 0, Y: 0`

### `css/main.css`

Relevant styles are located around line 499.

The coordinate label now has:

- a compact white box
- enough minimum width for the combined coordinate text
- separate color styling for the `X` and `Y` values

The axes remain:

- green for `X`
- blue for `Y`

## Audit Findings

### Where F10 lives

- The toggle is implemented in [`js/input.js`](./js/input.js)
- The overlay is rendered by `updateDebugAxesOverlay()`

### Where mouse coordinates are computed

- The current mouse position is tracked in the document mousemove handler in [`js/input.js`](./js/input.js)

### Why the old label felt wrong

- The previous layout treated `X` and `Y` as separate axis labels
- The placement logic pushed labels to opposite sides of the viewport
- That made the coordinate readout feel detached from the point being inspected

## Validation

### Passed

- `node --check js/input.js`

### Verified by source inspection

- combined coordinate label exists in the runtime code
- overlay markup is present in `game.html`
- overlay CSS is present in `css/main.css`
- overlay elements remain excluded from backpack capture logic

### Not fully re-run in this environment

- live interactive F10 toggling in a real browser session was not re-exercised during this pass

## Risks / Notes

- If the browser session still shows an old layout, it likely needs a hard refresh to load the updated runtime files.
- The label is now positioned close to the cursor, but still clamps to the viewport when necessary so it stays readable.

## Recommendation

Keep this patch as the pedagogical coordinate overlay baseline and do one quick browser QA pass to confirm:

- `F10` shows / hides the overlay
- the coordinate label reads as a combined `X, Y` value
- the label stays near the cursor
- the tooltip and backpack still behave normally

