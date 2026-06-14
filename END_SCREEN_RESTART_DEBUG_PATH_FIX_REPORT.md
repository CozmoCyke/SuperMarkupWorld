# End Screen Restart Debug Path Fix Report

## Goal
Make `Rejouer depuis le début` use the same runtime path as:

`F9 -> niveau 0 -> Charger`

## Audit Findings
- The debug selector button `Charger` is wired in `js/input.js`:
  - `$("#debug-level-load").click(function () { loadDebugLevel(); });`
- `loadDebugLevel()` calls:
  - `window.debugLoadLevel(selectedLevel);`
- The end screen is not a separate iframe/template flow. It is injected into the game document by `js/game.js` with:
  - `$('.game-window').html(level.querySelector('#level_end').innerHTML);`
- Therefore, the restart control can call the same global debug loader directly.

## Why the Previous Restart Path Failed
- The previous restart path went through navigation/hash/reload behavior instead of directly calling the debug-level loader.
- That introduced an extra step and did not reliably return the game to the same runtime path that the debug selector uses.

## Fix Applied
- `levels/level_end.html`
  - The restart control is now a real button that directly calls:
    - `window.debugLoadLevel(0)`
  - The button text remains:
    - `Rejouer depuis le début`

## Files Touched
- `levels/level_end.html`
- `js/game.js`

## Validation Performed
- `node --check js/game.js` OK
- `node --check js/input.js` OK
- Verified the button markup in the browser:
  - tag: `BUTTON`
  - handler:
    - `if (window.debugLoadLevel) { window.debugLoadLevel(0); } return false;`

## Notes
- `level9` remains separate and debug-only.
- Live preview, tooltip, backpack, and `Créer` were not modified by this fix.
- The browser automation environment available in this session did not reliably expose the game's live JS context for a fully automated end-to-end click trace, so this fix is validated by:
  - the exact handler wiring
  - the existing debug selector path it reuses

