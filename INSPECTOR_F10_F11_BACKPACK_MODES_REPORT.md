# INSPECTOR_F10_F11_BACKPACK_MODES_REPORT

## Summary

I separated the inspection concerns into three clearer runtime paths:

- `F10`: cursor coordinates only
- `F11`: component properties only
- backpack: reusable capture state that reflects the active inspection mode(s)

The code now supports:

- `F10` overlay with combined `X,Y`
- `F11` properties tooltip without `X/Y`
- combined capture modes for the backpack
- coordinate-only copy buttons `X`, `Y`, `XY`
- properties copy buttons `ID`, `CLASS`, `TAG`, `CSS`

## Files Modified

- [`js/input.js`](./js/input.js)
- [`game.html`](./game.html)
- [`css/main.css`](./css/main.css)

## Behavior Implemented

### `F10`

- shows the axes overlay
- keeps the combined coordinate label
- keeps the restored coordinate placement
- still uses the same vertical reference as the tooltip properties
- still avoids overlapping the properties tooltip when both are visible

### `F11`

- toggles the component properties tooltip on/off
- when enabled, the tooltip shows only:
  - `ID`
  - `Class`
  - `Tag`
  - `CSS`
- `X` and `Y` are no longer part of the properties tooltip

### Backpack capture

The backpack now distinguishes between:

- coordinates only
- properties only
- combined capture

Visible button sets:

- coordinates only:
  - `X`
  - `Y`
  - `XY`
- properties only:
  - `ID`
  - `CLASS`
  - `TAG`
  - `CSS`
- combined:
  - all seven buttons

The `XY` button inserts a placement-friendly string:

- `left: 123px; bottom: 456px;`

## Constraints Kept

- no gameplay changes
- no level changes
- no change to `js/engine.js`
- no quadrant-placement system reintroduced
- no change to the normal tooltip behavior when `F11` is off
- no commit

## Validation

### Passed

- `node --check js/input.js`

### Browser runtime attempt

I connected to the in-app browser and verified that the page loads and the base UI is present.

I also confirmed from the page snapshot that the game is on the correct local URL and that the initial screen renders normally.

However, the available browser automation surface in this environment did not reliably accept the function-key interaction needed to fully exercise `F10` / `F11` live:

- keyboard dispatch for `F10` / `F11` failed in the in-app browser runtime
- screenshot capture also timed out on the current tab

So I cannot honestly claim a complete real-browser verification of the new toggle flow from this session alone.

## Notes / Risks

- The implementation is intentionally narrow: it adds a new `F11` toggle and reuses the existing `F10` logic rather than introducing a larger inspection framework.
- The backpack state is now mode-aware, so if future work changes the capture rules, the button visibility logic will likely need one more pass.

## Recommendation

Open the page in the browser and manually verify:

- `F10` shows the axes and combined coordinates
- `F11` shows only the properties tooltip
- `F10 + F11` keeps both visible without overlap
- the backpack exposes the correct button set for each mode

