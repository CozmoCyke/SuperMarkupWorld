# Component Backpack Empty Feedback Report

## Files modified

- [`js/input.js`](./js/input.js)
- [`css/main.css`](./css/main.css)

## What changed

- Clicking `Copie info` while the backpack is empty now shows a short temporary message:
  `Clique d’abord un élément à capturer.`
- The message appears in the existing backpack status area.
- After a short delay, the status returns automatically to `Sac : vide`.
- The backpack logic itself was not changed.

## Validation performed

- `node --check js/input.js`
- Runtime test in the actual game iframe

## Runtime results

- Initial state: `Sac : vide`
- Empty backpack click:
  - no text inserted into `#htmlcommand`
  - temporary warning displayed
  - status returned to `Sac : vide`
- After capturing a component:
  - status changed to `Sac : #goal`
  - `Copie info` inserted the raw component block normally
- Live preview, `Créer`, and tooltip remained functional.

## Notes

- No alert dialog was added.
- No gameplay logic was modified.
- No additional inventory or shortcut was introduced.
