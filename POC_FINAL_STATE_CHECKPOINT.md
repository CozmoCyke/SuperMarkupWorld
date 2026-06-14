# POC Final State Checkpoint

This document captures the repository state that is being archived as the final
experimental level-editor POC snapshot before the approach is retired.

Later cleanup work removed the active POC entry points from the main runtime,
but this checkpoint remains the preserved historical reference for the archived
snapshot.

## What this checkpoint preserves

- The real game runtime editor UI.
- The insert palette backed by `edit_insertable_objects_catalog.json`.
- The palette bridge used by the POC level editor.
- The debug/editor reports and validation notes produced during the POC work.
- The related runtime and preview assets that make the current level-editor
  experience reproducible.

## Current validated behavior

- The real runtime palette still exposes the three visible categories:
  `Base HTML`, `Construction niveau`, and `Animations`.
- The POC preview reuses the runtime editor flow instead of maintaining a
  second independent palette.
- The insert palette remains driven from the shared catalog rather than from a
  duplicated POC-specific list.

## Files intentionally part of the archive

- `js/input.js`
- `js/game.js`
- `js/engine.js`
- `game.html`
- `index.html`
- `css/main.css`
- `tools/level-editor-poc/preview.html`
- `tools/level-editor-poc/convert_editable_level_to_html.js`
- `tools/level-editor-poc/editable_level_sample.json`
- `tools/level-editor-poc/output/*.html`
- `tools/level-editor-poc/output/*.css`
- `tools/level-editor-poc/real_level_sample.json`
- `edit_insertable_objects_catalog.json`
- The report files generated during the audit and POC validation process.

## What is not meant to be archived as project state

- Local checkpoint backup files created for safety during the archiving process.
- Browser cache and screenshot artifacts created only for temporary validation.

## Notes

- This checkpoint is intended to remain a historical snapshot of the final POC
  iteration.
- The repository may contain additional in-progress or exploratory files, but
  this archive specifically preserves the final state needed to understand and
  reproduce the editor bridge work.
