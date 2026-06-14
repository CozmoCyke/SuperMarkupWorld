# LEVEL_EDITOR_POC_USE_REAL_GAME_RENDER_PIPELINE_REPORT

## Why the old runtime-like shell was the wrong direction

The previous `Runtime-like level6 preview` in `tools/level-editor-poc/preview.html` tried to recreate game context by hand: custom shell, custom wall blocks, custom water, custom player placement, custom tooltip context, and custom coordinate alignment.

That approach could never guarantee the exact real-game result because the true rendering comes from the actual game runtime:

- `game.html` defines the real page shell and loads the runtime CSS files.
- `js/game.js` selects the current imported level and injects `#levelN` into `.game-window`.
- `js/engine.js` applies collision logic, player motion, goal detection, death/reset, and win transitions.
- the visible game frame also depends on real runtime elements such as `.game-window`, `.game-border`, `.wallleft`, `.wallright`, `.water`, `#guy`, and `#speech-bubble`.

So any shell that manually repositions water or walls is always an approximation, not the game.

## How the real game loads and renders levels

The real game flow is:

1. `game.html` loads the runtime CSS and the HTML imports for `levels/level0.html` to `levels/level9.html`.
2. `js/game.js` reads the current level from save state.
3. `js/game.js` copies `#levelN` from the imported fragment into `.game-window`.
4. `js/engine.js` continuously updates collisions and player motion against the actual DOM obstacles.
5. Hints, goal detection, player reset, and end screen behavior are all handled by the real runtime.

To force a debug level without mutating the save, I added a minimal debug-only hook in `js/game.js`:

- `game.html?level=6&debugPreview=1`

That hook is intentionally narrow and only activates when `debugPreview=1`, `preview=1`, or `runtimePreview=1` is present.

## What was reused

The POC now reuses the real runtime directly instead of faking it:

- `tools/level-editor-poc/preview.html` now renders a `Real game render` mode as an `iframe` pointing to the real `game.html`.
- the iframe forces level 6 through the debug hook.
- the existing code views are kept, including `Sample POC`, `JSON`, `HTML`, `CSS`, and `Levels HTML`.
- `Levels HTML` now loads the real `../../levels/level6.html` file directly.

## How to open level 6 in the real render

The real render mode uses:

- `../../game.html?level=6&debugPreview=1&v=level-editor-poc-20260611-real-game-render`

This keeps the preview isolated while still using the actual game runtime.

## What still remains as approximate preview content

The POC still keeps the pedagogical / source views:

- `Sample POC`
- `JSON`
- `HTML`
- `CSS`
- `Levels HTML`

Those are useful for source inspection and editing, but the trustworthy visual reference is now the real runtime render.

## What is now the reference of truth

For visual correctness, the reference is the real game runtime in `game.html`, not the shell inside the POC.

For source correctness, `Levels HTML` points to the actual `levels/level6.html` file.

## Files modified

- [`/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/game.js`](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/game.js)
- [`/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/engine.js`](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/engine.js)
- [`/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/input.js`](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/input.js)
- [`/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html`](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html)

No `levels/*.html` file was modified.

## Browser validation

Validated in the browser runtime:

- `http://localhost:8000/game.html?level=6&debugPreview=1` renders the real level 6 state and shows `Niveau 7 / 9`.
- `tools/level-editor-poc/preview.html` switches to `Real game render`.
- the real render iframe points to `../../game.html?level=6&debugPreview=1&v=level-editor-poc-20260611-real-game-render`.
- `Levels HTML` loads the real `levels/level6.html` content directly.
- `Sample POC` can still be restored after switching away.
- the `JSON`, `HTML`, `CSS`, and `Levels HTML` tabs still switch correctly.

Clipboard note:

- the `Copier` button remained wired, but the in-app browser runtime still returned `Erreur copie` during validation, so that part could not be positively confirmed in this environment.

F9 note:

- the game DOM still contains the debug panel and `Level Editor POC` button.
- the button path remains `tools/level-editor-poc/preview.html` in `js/input.js`.

## Git state

The worktree is still dirty.

My changes are limited to:

- `js/game.js`
- `js/engine.js`
- `js/input.js`
- `tools/level-editor-poc/preview.html`

There are also pre-existing unrelated modifications already present in the worktree.
