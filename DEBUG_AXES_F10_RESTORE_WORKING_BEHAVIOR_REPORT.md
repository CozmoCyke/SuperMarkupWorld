# DEBUG_AXES_F10_RESTORE_WORKING_BEHAVIOR_REPORT

## Summary

I reverted the F10 quadrant-placement experiment that caused the visual regression and restored the simpler working behavior:

- green horizontal `X` axis
- blue vertical `Y` axis
- combined coordinate label `X: ..., Y: ...`
- coordinate label positioned near the cursor again

## What Was Reverted

The following additions from the quadrant experiment were removed from [`js/input.js`](./js/input.js):

- quadrant selection helpers
- rectangle overlap helpers
- explicit separate placement of the properties tooltip and the coordinate label into different quadrants

## What Was Kept

The earlier working F10 behavior remains:

- axes are visible
- `X` is green
- `Y` is blue
- coordinates are shown together
- the coordinate label still follows the cursor with a local clamp
- `pointer-events: none` remains in effect
- the overlay stays excluded from backpack capture

## Files Modified

- [`js/input.js`](./js/input.js)

## Validation

### Passed

- `node --check js/input.js`

### Expected Runtime Result

After reload in a real browser:

- `F10` should toggle the axes overlay
- the coordinate label should no longer be fixed at `0,0` in the top-left corner
- `X` should no longer be pinned only above
- `Y` should no longer be pinned only on the left
- the coordinates should again reflect the actual cursor position

## Notes

This is a rollback of the last experiment only. No gameplay, level, tooltip, backpack, or live preview behavior was intentionally changed.

