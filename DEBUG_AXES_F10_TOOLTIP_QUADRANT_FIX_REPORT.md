# DEBUG_AXES_F10_TOOLTIP_QUADRANT_FIX_REPORT

## Goal

Fix the visual conflict between:

- the component properties tooltip
- the `X,Y` coordinate window shown by `F10`

The two windows must remain visible at the same time and should not overlap.

## What Was Audited

### 1) Properties tooltip placement

The properties tooltip is still positioned in [`js/input.js`](./js/input.js) inside the document `mousemove` handler.

It is rendered with:

- `$('.tooltip').appendTo(document.body)`
- `left / top` positioning based on cursor coordinates
- viewport clamping for the normal non-`F10` path

### 2) `X,Y` coordinate window placement

The `F10` coordinate label is handled by the debug axes overlay in:

- [`game.html`](./game.html)
- [`css/main.css`](./css/main.css)
- [`js/input.js`](./js/input.js)

The coordinate text is now rendered as a combined label:

- `X: 963, Y: 681`

### 3) Why the conflict happened

Before this fix:

- the tooltip and the coordinate label were both trying to live around the same cursor neighborhood
- the coordinate label could end up underneath the tooltip because the tooltip has the higher stacking priority
- the placement logic did not explicitly reserve separate quadrants for the two windows when `F10` was active

## Fix Implemented

### New quadrant-aware placement

A small placement helper was added in [`js/input.js`](./js/input.js).

When `F10` is ON:

- the tooltip and the coordinate label are each assigned a different quadrant around the cursor
- the four quadrants are considered:
  - top-left
  - top-right
  - bottom-left
  - bottom-right
- the code prefers a quadrant based on cursor position
- if the preferred quadrant is occupied, another free quadrant is chosen
- if a candidate would overflow the viewport, it is clamped back inside the viewport

### Normal mode unchanged

When `F10` is OFF:

- the properties tooltip keeps its original normal placement logic

## Files Modified

- [`js/input.js`](./js/input.js)

## Validation

### Passed

- `node --check js/input.js`

### Source-level verification

- the properties tooltip still uses the existing runtime tooltip path
- the coordinate label is still rendered by the `F10` debug overlay
- the backpack exclusion list still includes the debug overlay elements

### Not fully re-run in this environment

- a complete real-browser visual QA pass for the two separate windows was not re-executed during this turn

## Expected Runtime Result

With `F10` active:

- the properties tooltip should remain visible
- the `X,Y` coordinate label should remain visible
- the two windows should be separated into different quadrants
- the coordinate label should no longer be hidden behind the properties tooltip

With `F10` inactive:

- tooltip behavior should stay unchanged

## Notes / Remaining Risk

If a browser session still shows old behavior, it likely needs a hard refresh so the updated `js/input.js` is loaded.

## Recommendation

Do one short browser QA pass with `F10` on and move the cursor through all four quadrants to confirm:

- both windows remain readable
- they do not overlap
- `F9`, live preview, backpack, and `Créer` still work normally

