# End Screen Restart Fix Report

## Bug
- The `Rejouer depuis le début` control on the end screen did not reliably return the game to the first normal level.
- The game could remain stuck on `level_end.html`.

## Audit Findings
- The restart control is defined in `levels/level_end.html`.
- The end screen is inserted into the same game document via `.html(...)` from `js/game.js`.
- The safest existing level-load path is still the normal `stats.level` flow in `js/game.js`, which renders `level0` when the saved level is `0`.
- `stats.level` is persisted through `localStorage`, so the restart must clear that saved progress, not just change the visible screen.

## Root Cause
- The previous restart control depended too much on a fragile in-page click path.
- It also used a relative destination that could resolve incorrectly when the end screen was opened directly.

## Fix Applied
- `levels/level_end.html`
  - Replaced the restart control with an absolute link:
    - `/game.html?v=20260609rt4#restart`
  - This makes the action work from both:
    - the end screen injected inside the game
    - a direct open of the end-screen file during local testing

- `js/game.js`
  - Added a restart bootstrap check:
    - if `location.hash === '#restart'`, the game clears saved progress and removes the hash from the URL
  - Kept the existing delegated fallback handler.
  - Restart now resets saved progress to `0` before the normal load path restores `level0`.

- Cache-busting
  - Bumped the active URLs to `rt4` so the browser does not reuse an older copy of the end screen.

## Verification
- `node --check js/game.js` OK
- `node --check js/input.js` OK
- Browser test:
  - opened the end screen
  - clicked `Rejouer depuis le début`
  - the browser navigated back to `http://127.0.0.1:8000/game.html?v=20260609rt4`
  - the page returned to the normal game intro/level-0 state instead of staying on the end screen

## Remaining Notes
- `level9` stays separate and debug-only.
- The historical WebComponents console error remains unchanged and unrelated.

