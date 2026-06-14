# DEBUG_AXES_F10_Y_COORDINATE_SYSTEM_FIX_REPORT

## Summary

I corrected the vertical coordinate mismatch between:

- the `F10` coordinate label `X,Y`
- the properties tooltip

The label now uses the same pedagogical `Y` reference as the tooltip:

- `Y = windowHeight - mouseY`

This keeps the axes unchanged while aligning the displayed coordinate system.

## Audit Findings

### 1) Properties tooltip Y calculation

The properties tooltip still gets its `Y` value from:

- [`js/input.js`](./js/input.js) `getTargetSnapshot()`
- `y: windowHeight - currentMousePos.y`

### 2) F10 label Y calculation

The `F10` label was previously using the cursor position directly from the top of the viewport.

That made it disagree with the tooltip by exactly the viewport height offset.

### 3) Reference height

The project already uses the current window height as the runtime reference via:

- `windowHeight = $(window).height()`

This is used instead of a hard-coded `768` value.

## Fix Implemented

### `js/input.js`

The F10 overlay now computes two separate values:

- `yAxis` for the visual axis line position
- `yLabel` for the displayed coordinate

Behavior now is:

- the green/blue axes stay exactly as before
- the displayed coordinate label uses the same vertical reference as the tooltip
- the overlap-avoidance helper for the label remains in place

## Files Modified

- [`js/input.js`](./js/input.js)

## Validation

### Passed

- `node --check js/input.js`

### Expected Runtime Check

In a browser with `F10` enabled:

- hover an element and compare the `Y` shown in the tooltip with the `Y` shown in the F10 label
- the two values should now match
- `X` should remain consistent
- the label should still avoid the tooltip overlap

## Constraints Respected

- no gameplay changes
- no level changes
- no axis placement change
- no change to tooltip normal behavior when `F10` is off
- no commit

