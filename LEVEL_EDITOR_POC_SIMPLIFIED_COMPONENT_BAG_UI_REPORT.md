# LEVEL_EDITOR_POC_SIMPLIFIED_COMPONENT_BAG_UI_REPORT

## Goal

Simplify the visible `Sac évolué` UI in the level editor POC so it behaves like a compact component picker:

- list components;
- click a component;
- send its HTML into `Edit`;
- preview the change in memory;
- export the edited level HTML.

## What Was Removed From the Visible UI

- `Reset selected`
- `Copy diff`
- `Ordre DOM`
- `Sélecteur`
- `Tag`
- `ID`
- `Classes`
- `Style inline`
- `Description`
- `Statut`
- `HTML original`
- `HTML courant édité`
- the redundant technical detail block for the selected component

## What Remains Visible

- `Sac évolué`
- a simple count like `10 composants`
- `Refresh components`
- `Preview edit`
- `Reset all`
- `Copy edited level HTML`
- the component listbox
- `Edit`, which keeps the selected component HTML

## Implementation Notes

- The detailed component metadata is still kept internally for selection, previewing, and export.
- The visible detail panel was removed entirely.
- The listbox label for modified entries is now lightweight: ` (modifié)`.
- The status line now uses `composants` instead of the more technical `éléments`.

## Behavior Preserved

- Clicking a component still sends its HTML into `Edit`.
- `Preview edit` still applies the current `Edit` content in memory only.
- `Reset all` still clears temporary preview edits.
- `Copy edited level HTML` still exports the in-memory edited level HTML.
- The real game render remains the reference for previewing.

## Validation

- Static review confirmed the visible technical blocks were removed from `tools/level-editor-poc/preview.html`.
- The browser validation attempt was limited because the in-app browser became unstable during reload/navigation after earlier phase work.
- I did not make any commit.

## Files Modified

- `tools/level-editor-poc/preview.html`
- `LEVEL_EDITOR_POC_SIMPLIFIED_COMPONENT_BAG_UI_REPORT.md`

## Git State

- No commit created.
- Worktree remains dirty.
- This change only simplified the visible `Sac évolué` UI; it did not write to `levels/*.html`.
