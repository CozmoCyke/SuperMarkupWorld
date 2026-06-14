# Component Backpack Captured Label Report

## Files modified

- [`game.html`](./game.html)
- [`css/main.css`](./css/main.css)
- [`js/input.js`](./js/input.js)

## What changed

- The backpack now keeps a visible captured-component label.
- Empty state remains:
  - `Sac : vide`
- Captured state now shows:
  - `Sac : #goal`
  - or another best available repère such as `#id`, `.class`, or tag name
- The four small info buttons remain:
  - `ID`
  - `CLASS`
  - `TAG`
  - `CSS`

## Pedagogical intention

- The learner now always sees which component is in the backpack.
- The buttons let the learner choose exactly which raw piece of information to reuse.
- This avoids dumping a full solution block and keeps the mental model simple.

## Runtime validation performed

- `node --check js/input.js`
- Runtime browser test on the live iframe game

## Runtime results

### Empty state

- `Sac : vide`
- info buttons hidden / disabled

### Captured state

- after clicking `#goal`, the status became `Sac : #goal`
- the four buttons became visible and enabled
- the buttons remained separate actions for raw values only

### Button output tested on `#goal`

- `ID` inserted: `goal`
- `CLASS` inserted: `obstacle goal`
- `TAG` inserted: `DIV`
- `CSS` inserted: `#goal`

### Other checks

- clicking another component replaced the stored component info
- live preview still worked
- `Créer` still worked
- tooltip still worked
- UI clicks were still ignored as capture targets

## Notes

- The label shown in the backpack uses the most readable available repère.
- This is intentionally lightweight and stays within the existing backpack logic.

## Console notes

- No new gameplay-breaking error was introduced.
- The known historical WebComponents error from `js/webcomponentsjs/src/ShadowDOM/wrappers/Text.js` still appears and is unrelated to this patch.

## Conclusion

- The backpack is now clearer for learners while preserving the one-component design and the separate raw-info buttons.
