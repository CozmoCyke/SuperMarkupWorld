# Component Backpack Info Buttons Report

## Files modified

- [`game.html`](./game.html)
- [`css/main.css`](./css/main.css)
- [`js/input.js`](./js/input.js)

## What changed

- Replaced the single `Copie info` action with four smaller buttons:
  - `ID`
  - `CLASS`
  - `TAG`
  - `CSS`
- Kept the backpack limited to one captured component.
- Kept the click-capture mechanic unchanged.
- Kept the live preview behavior unchanged.

## UI behavior

- Empty backpack:
  - shows `Sac : vide`
  - action buttons stay hidden and disabled
- Captured backpack:
  - shows `Sac :`
  - reveals the four buttons
  - each button inserts only one raw piece of information into `#htmlcommand`

## Runtime validation performed

- `node --check js/input.js`
- Runtime browser test on the live iframe game

## Runtime results

### Initial state

- `Sac : vide`
- buttons hidden / disabled

### After capturing a component

- action buttons visible
- buttons enabled for the fields that exist

### Button behavior tested on `#goal`

- `ID` inserted:
  - `goal`
- `CLASS` inserted:
  - `obstacle goal`
- `TAG` inserted:
  - `DIV`
- `CSS` inserted:
  - `#goal`

### Other checks

- Capturing another component replaces the currently available data.
- Live preview still works after insertion.
- `Créer` still works.
- Tooltip still works.
- UI clicks are still ignored by the backpack capture logic.

## Notes

- The buttons intentionally insert raw values only.
- They do not generate a full solution snippet.
- This keeps the task closer to “pick the useful information yourself”.

## Console notes

- No new gameplay-breaking error was introduced.
- The known historical WebComponents error from `js/webcomponentsjs/src/ShadowDOM/wrappers/Text.js` still appears and is unrelated to this patch.

## Conclusion

- The backpack UI is now simpler and more pedagogical.
- It gives the learner a smaller choice set and avoids dumping a full info block at once.
