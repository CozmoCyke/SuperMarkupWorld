# LEVEL_EDITOR_POC_RUNTIME_INSERT_PALETTE_BRIDGE_REPORT

## Goal

Make the Level Editor POC reuse the real game `Insérer` palette automatically, without duplicating:

- the JSON catalog
- the six categories
- the HTML templates
- the filtering rules
- the special handling for `img`, `a`, and `TAG`
- the visible rename to `Sélecteur CSS`

The real runtime remains the single source of truth.

## What The Runtime Now Exposes

The real game already loads the catalog and builds the palette from it:

- `loadInsertPaletteCatalog()` loads `edit_insertable_objects_catalog.json`
- `renderInsertPalette()` filters and renders the safe beginner set
- `renderInsertPaletteGrid()` builds the buttons
- `insertCatalogItem(paletteKey)` inserts the template in `Edit`

Relevant runtime code:

- [js/input.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/input.js#L604)
- [js/input.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/input.js#L619)
- [js/input.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/input.js#L628)
- [js/input.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/input.js#L635)

The runtime also exposes a minimal API on `window.SuperMarkupEditor`:

- `getInsertCatalog()`
- `getInsertCategories()`
- `getInsertItems()`
- `getInsertPaletteState()`
- `insertCatalogItem(paletteKey)`

This API returns the already-filtered safe palette data and calls the runtime insertion path directly.

## How The POC Reuses It

The POC now opens the real game iframe from the same origin:

- `previewFrame` loads `../../game.html?level=...`

Relevant POC code:

- [tools/level-editor-poc/preview.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html#L1986)
- [tools/level-editor-poc/preview.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html#L1990)

On load, the POC reads `previewFrame.contentWindow.SuperMarkupEditor`, pulls the runtime palette state, and renders a mirror UI with the same category names and item labels.

Relevant POC bridge code:

- [tools/level-editor-poc/preview.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html#L920)
- [tools/level-editor-poc/preview.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html#L953)
- [tools/level-editor-poc/preview.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html#L1119)

When a user clicks an item in the POC, it calls the runtime API:

- `insertCatalogItem(paletteKey)`

That runtime function reuses the real editor insertion flow, so the inserted HTML is the same in both surfaces.

## Absence Of Duplication

No second catalog file was added in `tools/level-editor-poc`.

No second list of insertable objects was hardcoded in the POC JavaScript.

The POC only consumes the runtime API and renders the returned state.

## What The POC Shows

The POC now mirrors the same six families as the runtime:

- `Bases HTML`
- `Construction du niveau`
- `Gameplay`
- `Animation`
- `Décor`
- `Contenu pédagogique`

The same beginner-safe filtering is preserved because the POC reads the runtime state after the runtime has already filtered the palette.

## Validation Notes

### Same HTML path

The runtime insertion path is shared, so the HTML template inserted into `Edit` is the same template that the real game uses.

### `img`, `a`, `TAG`

These remain handled by the runtime editor logic, not by the POC:

- `img` inserts a safe `src` and `alt`
- `a` inserts an explicit `href`
- `TAG` uses the captured node-aware template path

### `Sélecteur CSS`

The visible label stays `Sélecteur CSS` in the runtime and the POC reflects the same runtime state.

### Same-origin access

The POC uses the real runtime iframe under the same local origin, so `contentWindow.SuperMarkupEditor` is reachable.

## Validation Performed

### Runtime

- `node --check js/input.js`
- `http://localhost:8000/game.html` returned `200`

### POC bridge

- `node --check` on the POC inline script after extraction returned cleanly
- `http://localhost:8000/tools/level-editor-poc/preview.html` returned `200`

## Files Modified

- [js/input.js](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/js/input.js)
- [tools/level-editor-poc/preview.html](/C:/dev/SuperMarkupWorld/IlMondoDelMarkup_local/tools/level-editor-poc/preview.html)

## Git State

- Working tree is dirty
- No commit was created
- Existing unrelated modifications are still present in the worktree
