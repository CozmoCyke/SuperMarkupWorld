# LEVEL_EDITOR_POC_DRAFT_TRACKING_EXPORT_PHASE5_REPORT

## Summary

Phase 5 extends the debug-only level editor POC with draft tracking and non-destructive export.
The editor now tracks modified components in memory, shows a global draft counter, exposes original and current HTML in the `Sac évolué` detail panel, and provides export buttons for the edited level HTML and a diff summary.

## What Changed

- Added draft markers to the `Sac évolué` listbox entries when a component has an in-memory edit.
- Added a global draft status badge:
  - `0 brouillon`
  - `1 brouillon`
  - `N brouillons`
- Expanded the component detail panel so the selected item shows:
  - component metadata;
  - original HTML;
  - current edited HTML;
  - modified/original status.
- Added export actions:
  - `Copy edited level HTML`
  - `Copy diff`
- Kept the phase 4 non-destructive edit flow intact:
  - selection still feeds `Edit`;
  - `Preview edit` still applies in memory only;
  - `Reset selected` still restores the selected component;
  - `Reset all preview edits` still clears all drafts.

## Draft Tracking

The POC keeps all draft state in memory through `previewEditRecords`.

For each selected component, the record stores:

- `originalHtml`
- `currentHtml`
- `currentElement`
- item metadata used to resolve the DOM node again

The listbox is refreshed from that state so modified components are visibly tagged.

## Export Behavior

### `Copy edited level HTML`

This button builds the current level HTML by:

1. parsing the source level HTML in memory;
2. replacing the matching source elements for each modified record;
3. serializing the resulting document back to HTML;
4. copying the result to the clipboard.

Nothing is written to `levels/*.html`.

### `Copy diff`

This button copies a text summary of the modified components, including:

- component selector;
- original HTML;
- edited HTML.

## Debug Proxy Hardening

The hidden debug editor proxy now acts as the stable phase 5 editing surface.

Important safety adjustment:

- `Preview edit` now reads the proxy HTML directly when present.
- The proxy is synchronized with the selected component through the existing debug path.
- The proxy sync was kept minimal to avoid observer loops.

That keeps the feature debug-only and avoids touching the real game outside `debugPreview=1`.

## Validation

### Confirmed by static review

- `tools/level-editor-poc/preview.html` contains the new draft counter, modified markers, detail panel, and export buttons.
- The export functions are wired to clipboard copy actions.
- The preview-edit path remains non-destructive and in-memory only.
- No `levels/*.html` file is written by this phase.

### Browser validation status

I attempted live validation in the in-app browser on the preview page, but the browser automation became unstable during reload/navigation after the proxy-edit work.
Because of that instability, I could not complete a clean end-to-end browser pass for every item in this phase from the automated session.

## Files Modified

- `tools/level-editor-poc/preview.html`

## Git State

- No commit was created.
- The worktree remains dirty.
- This phase only changed `tools/level-editor-poc/preview.html` directly, but the repository already contains many unrelated modified and untracked files from earlier work.
