# LEVEL_EDITOR_POC_EDIT_BAG_TOP_LAYOUT_FIX_REPORT

## Goal

Move the `Sac évolué` listbox back into the top editing row so it stays beside `Edit` and above the real game render.

## Real Cause

The DOM order was already close to correct, but the layout was still wrong because the editor row was allowed to wrap and the editor/sac widths were too wide for the effective viewport.

That meant the browser could stack the bag under `Edit`, which then appeared above the game only in DOM terms, not visually.

## Fix Applied

- Added a dedicated `editor-row` above the game area.
- Kept `Edit` on the left and `Sac évolué` on the right.
- Forced the editor row to stay horizontal on desktop:
  - `display: flex`
  - `flex-wrap: nowrap`
  - `align-items: flex-start`
  - `overflow-x: auto`
- Reduced the panel widths so they fit side by side in the current browser viewport:
  - `Edit` uses `flex: 1 1 auto` with a smaller minimum width.
  - `Sac évolué` uses a narrower fixed flex basis.
- Kept the game in its own row below the editor row.

## Duplicate Check

No duplicate `Sac évolué` panel was found in the HTML. The issue was layout wrapping, not a second visible bag.

## Layout Result

The visible order is now:

1. `Edit`
2. `Sac évolué`
3. `Real game render`

That matches the intended top layout:

```text
[ Edit ] [ Sac évolué / listbox composants ]

[ Fenêtre du jeu / Real game render ]
```

## Bounding Boxes

### Before

- `Edit`: `top=290.40`, `right=336.67`
- `Sac évolué`: `top=609.52`, `left=20.00`, `bottom=1076.45`
- `Game`: `top=1090.45`

These numbers show the bag had fallen below `Edit` and the game sat underneath both.

### After

- `Edit`: `top=171.73`, `right=324.00`
- `Sac évolué`: `top=171.73`, `left=338.00`, `bottom=652.66`
- `Game`: `top=666.66`

These numbers satisfy the placement checks:

```js
Math.abs(br.top - er.top) < 20
br.left >= er.right - 10
br.bottom <= gr.top + 10
```

## Behavior Preserved

- Clicking a component still sends its HTML into `Edit`.
- `Preview edit` still applies the change in memory only.
- `Refresh components` still exists.
- `Copy edited level HTML` still exists.
- No `levels/*.html` file is modified.
- No gameplay logic was changed.

## Validation Notes

- The layout was validated with `getBoundingClientRect()` in the browser.
- The browser session did not reliably populate the iframe runtime during this turn, so I did not claim a full live component-selection pass from the browser tool.

## Files Modified

- `tools/level-editor-poc/preview.html`
- `LEVEL_EDITOR_POC_EDIT_BAG_TOP_LAYOUT_FIX_REPORT.md`

## Git State

- No commit created.
- Worktree remains dirty.
- This fix is limited to the POC layout file and its report.
