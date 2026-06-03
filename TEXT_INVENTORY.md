# Text Inventory

Date of audit: 2026-06-03

## Inventory summary

Le texte à traduire se trouve principalement dans `index.html`, `game.html` et `levels/level*.html`. Le code JS contient aussi des chaînes visibles, mais elles sont peu nombreuses.

## Files containing translatable text

| File | Type of text | Language detected | Priority |
|---|---|---|---|
| `index.html` | Welcome/help paragraph, MDN help link text | Italian, English | High |
| `game.html` | Story intro, end screen, command-window labels, story button, speech bubble controls, textarea default HTML snippet | Italian, English | High |
| `js/game.js` | Story array used at launch; injected into the intro screen | Italian | High |
| `js/input.js` | Tooltip labels (`ID`, `Class`), console debug strings | English | Low |
| `levels/level0.html` | Level hint texts | Italian | High |
| `levels/level1.html` | Level hint texts | Italian | High |
| `levels/level2.html` | Level hint texts | Italian | High |
| `levels/level3.html` | Level hint texts | Italian | High |
| `levels/level4.html` | Level hint texts | Italian | High |
| `levels/level5.html` | Level hint texts | Italian | High |
| `levels/level6.html` | Level hint texts | Italian and English mixed | High |
| `levels/level7.html` | Level hint texts | Italian | High |
| `levels/level8.html` | Level hint texts | Italian | High |
| `README.md` | Project description and play link | Italian | Low |

## Texts directly in HTML

| File | Text examples | Notes |
|---|---|---|
| `index.html` | "Benvenuti a Super Markup World..." | Public-facing explanation; should be translated early. |
| `game.html` | `ce l'hai fatta!`, `Congratulazioni...`, `Refresh the page to play again!`, `Finestra dei comandi HTML`, `Crea` | Mixed language; these strings are immediately visible in-game. |
| `game.html` | `OK`, `prev`, `next`, `Tooltip`, `ID`, `Class` | Small UI labels; best handled with the main UI pass. |

## Texts in JavaScript

| File | Text examples | Notes |
|---|---|---|
| `game.js` inline script in `game.html` | Five story sentences displayed at the intro | Part of the narrative; not isolated in a separate data file yet. |
| `input.js` | `blur`, `focus`, `X:` / `Y:` / `ID:` / `Class:` in tooltip output | Mostly developer-facing, but tooltip labels are visible to the player. |

## Texts in level files

| File | Content type | Notes |
|---|---|---|
| `levels/level0.html` | Basic goal explanation and how to place a div | Introduces the game loop and the `Crea` action. |
| `levels/level1.html` | Hint to create more platforms and change height | Builds on `bottom/height`. |
| `levels/level2.html` | Encouragement / no new mechanic explicitly named | Transition level. |
| `levels/level3.html` | Explains `px` and `%` | Important vocabulary for layout values. |
| `levels/level4.html` | Teaches changing width | Key CSS property. |
| `levels/level5.html` | Teaches changing height while jumping | Time-based interaction. |
| `levels/level6.html` | Teaches moving platforms and `<p>` vs `<div>` behavior | Mixed-language hint; important for HTML semantics. |
| `levels/level7.html` | Friend rescue hint | Endgame proximity. |
| `levels/level8.html` | Final friend rescue hint | Victory/final stage. |

## Priority order for translation

1. `game.html` and `index.html`
2. `js/game.js` story texts
3. `levels/level0.html` to `levels/level8.html`
4. `README.md`
5. Small visible labels in `js/input.js`

## Language notes

- Italian is the dominant source language.
- English appears in the help link text, one level hint, and the end screen prompt.
- No evidence of French text is present yet.
