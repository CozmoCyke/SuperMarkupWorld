# Debug Level Selector Patch Report

## Files modified

- [`index.html`](./index.html)
- [`game.html`](./game.html)
- [`css/main.css`](./css/main.css)
- [`js/game.js`](./js/game.js)
- [`js/input.js`](./js/input.js)

## What was added

- A hidden debug panel toggled with `F9`.
- A compact label `Debug niveau`.
- A level selector with explicit levels `0` to `9`.
- A `Charger` button that loads the selected level through the game’s existing level render path.

## Behavior

- `F9` toggles the panel on and off.
- `Charger` loads the chosen level without changing normal progression logic.
- The debug load does not persist a new save-game level on its own.
- The panel stays hidden by default.

## Validation performed

- `node --check js/input.js`
- `node --check js/game.js`
- Runtime browser test on the live iframe game

## Runtime results

- `F9` showed the debug panel.
- `F9` hid the debug panel again.
- Loading level `3` switched the game window to the level 3 content.
- Loading level `9` switched the game window to the experimental `HTML dans le monde` level.
- Live preview still worked.
- The `Créer` button still worked.
- The tooltip still worked.
- The backpack UI still worked.

## Console / runtime notes

- No new gameplay-breaking console errors were observed during the patch test.
- The browser still reports the historical WebComponents error from:
  `js/webcomponentsjs/src/ShadowDOM/wrappers/Text.js`
- That error appears to be pre-existing and unrelated to this patch.

## Cache-busting

- The iframe URL and game asset URLs were bumped to `v=20260609rt2` so the browser loads the patched runtime instead of stale cached scripts.

## Conclusion

- The debug selector is working locally and remains isolated from normal play.
