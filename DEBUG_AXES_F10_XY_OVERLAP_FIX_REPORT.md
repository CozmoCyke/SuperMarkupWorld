# DEBUG_AXES_F10_XY_OVERLAP_FIX_REPORT

## Summary

I added a minimal overlap-avoidance pass for the `F10` coordinate label so it no longer gets hidden behind the component properties tooltip.

This keeps the restored F10 behavior intact:

- axes remain visible
- `X` stays green
- `Y` stays blue
- coordinates remain combined as `X,Y`
- the coordinate label still follows the cursor
- no quadrant system was reintroduced

## What Was Changed

### `js/input.js`

A small helper was added to:

- read the runtime rectangles of the properties tooltip and the `X,Y` label
- detect overlap with `getBoundingClientRect()`
- try a short list of nearby offsets around the cursor only for the `X,Y` label
- keep the label inside the viewport
- avoid moving the axes themselves

The normal tooltip behavior when `F10` is OFF was not changed.

## Placement Strategy

When overlap is detected, the label tries these nearby placements in order:

- right-bottom
- right-top
- left-bottom
- left-top
- above
- below

If none of the candidates is perfect, the code keeps a nearby readable fallback instead of pushing the label to a far corner.

## Files Modified

- [`js/input.js`](./js/input.js)

## Validation

### Passed

- `node --check js/input.js`

### Intended Runtime Check

In a browser, the expected result is:

- `F10` on
- the `X,Y` label still follows the cursor
- the `X,Y` label no longer sits under the properties tooltip
- the tooltip remains visible
- the axes remain correct

## Constraints Respected

- no gameplay changes
- no level changes
- no reintroduction of the quadrant system
- no change to normal tooltip behavior when `F10` is off
- no commit

## Notes

This is a narrow visual fix only. The debug overlay, live preview, backpack, `Créer`, and `F9` logic were left alone.

