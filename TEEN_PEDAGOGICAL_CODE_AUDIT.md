# Teen Pedagogical + Technical Code Audit

Date: 2026-06-03
Reference commit: `0f784de Add initial French localization`
Branch: `fr-localization-v0-1`

## Executive Summary

`Super Markup World` is a charming, lightweight HTML/CSS puzzle game, and the core learning idea is strong for 15-year-olds: build with HTML, style with CSS, and understand how layout properties affect a scene. The game is already playful and approachable, but it still feels closer to a prototype than a polished classroom tool.

For adolescents around 15 years old, the main strengths are:

- short, concrete exercises;
- visible cause/effect between code and result;
- a fun fantasy wrapper that avoids pure worksheet vibes;
- real HTML/CSS vocabulary instead of simplified fake syntax.

The main weaknesses are:

- too much trial-and-error in a few levels;
- weak feedback when the player is wrong;
- some instructions are a bit vague or longer than necessary;
- the old browser/HTML-Imports stack is fragile;
- learning goals are not always explicit enough for a teen audience.

Overall judgment:

- **Technically playable**: yes, with caveats.
- **Pedagogically suitable for 15-year-olds**: yes, but only after a few clarity and feedback improvements.
- **Best use case**: a guided mini-game in class or as a warm-up challenge, not a fully self-explanatory standalone course.

## Technical Audit

### Architecture

The game is split into a thin shell and a separate game runtime:

- `index.html` is the landing page and contains an `iframe` pointing to `game.html`.
- `game.html` is the actual game screen.
- `levels/level0.html` to `levels/level8.html` are HTML Imports that contain the level layouts and hints.
- `js/game.js` loads the current level, shows the intro story, and controls hint bubbles.
- `js/engine.js` runs the movement, gravity, collision response, level completion, and win/lose flow.
- `js/input.js` injects the player’s HTML into a sandbox and converts it into obstacle classes.
- `js/collisions.js` computes overlap/collision state for the player and obstacles.

### Load Chain

1. `index.html` opens the game in an `iframe`.
2. `game.html` loads the CSS files, the HTML Imports for the nine levels, and the JS dependencies.
3. `webcomponentsjs/webcomponents.js` is included as a polyfill for the HTML Imports path.
4. `watch.min.js` observes `stats.level`.
5. `js/game.js` reads `localStorage.level`, injects the relevant level import, and opens hint bubbles.
6. `js/engine.js` starts the physics loop and checks collisions every frame.
7. `js/input.js` takes the typed HTML from `#htmlcommand`, injects it into `#sandbox`, and marks child elements as obstacles.

### Core Validation Logic

The validation is simple and readable:

- the player’s character is checked against obstacle rectangles;
- if the player touches a `deathfield`, they reset;
- if the player touches `friend`, the end screen appears;
- if the player touches `goal`, the level increments and is saved to `localStorage`;
- hint bubbles block gameplay until dismissed.

This is elegant for a small game, but it also means the game gives very little explanation when the player makes a wrong move.

### Dependencies and Fragility

Key dependencies:

- `jquery-1.12.0.min.js`
- `jquery-collision.min.js`
- `watchjs/src/watch.min.js`
- `webcomponentsjs/webcomponents.js`

Risks:

- HTML Imports are obsolete in modern web development and can be fragile in some browsers.
- The game depends on the `webcomponentsjs` polyfill for old behavior.
- jQuery 1.12 is very old.
- The game relies on `localStorage` for progress.
- Text and logic are still mixed in several files, especially `game.html` and the level files.

### Encoding Notes

The level files were stabilized to UTF-8 during localization, which is good. For the teen audience, this is important because broken accents make the game feel less polished and less trustworthy.

### Mixed Text and Logic

Text and logic are mixed in these places:

- `game.html`: intro story, end screen, buttons, command labels
- `js/game.js`: story text and bubble flow
- `js/input.js`: visible tooltip labels
- `levels/*.html`: gameplay layout and pedagogical hints in the same file

This is fine for a prototype, but it makes later improvements harder.

### Easy Technical Improvements Without Breaking the Game

- centralize strings in one data structure, even if only gradually;
- keep level HTML and pedagogical text more clearly separated;
- add stronger feedback strings for failure states;
- keep using the same `id` / `class` names and the same level import structure;
- preserve `localStorage.level` for compatibility;
- modernize the code only after the text/content layer is stabilized.

## Pedagogical Audit for 15-Year-Olds

### What Works Well

- The game is playful without being childish.
- The student sees immediate cause/effect.
- The language of HTML/CSS is real, not fake.
- The overall challenge is short enough to fit a class activity or a practice session.

### What Is Already Age-Appropriate

- Using HTML and CSS together is exactly the right level for many 15-year-olds.
- Terms like `div`, `p`, `px`, `%`, `width`, and `height` are appropriate.
- The game rewards experimentation, which is good for teens.

### Where It Risks Frustration

- Several levels rely on guessing rather than understanding.
- Wrong answers usually just reset the player without explanation.
- The pedagogy sometimes assumes the student already knows why a property matters.
- The visual goal may be obvious, but the learning goal is not always explicit.

### Motivation Risks

- If a student fails several times without explanation, the game can feel punishing.
- The old-school UI is charming, but a teen may need more “why this matters” context.
- The player may complete a level without being able to say what they learned.

### Missing Pieces for a Better Learning Experience

- A short “what you learned” line after each level.
- A progressive hint system instead of a single block of hints.
- A clearer separation between “structure” and “appearance”.
- A better explanation when the student makes a mistake.
- A final recap of concepts learned across the full session.

### Time and Flow Estimate

The game likely feels like a short session of roughly 10 to 20 minutes depending on the student’s familiarity with HTML/CSS. That is a good fit for a classroom warm-up or a self-paced mini challenge, but not enough for deep mastery on its own.

## Level-by-Level Audit

| Level | Notion travaillée | Ce que l’élève doit comprendre | Difficulté | Problème éventuel | Amélioration possible | Priorité |
|---|---|---|---|---|---|---|
| 0 | Créer un `div` simple | Un élément HTML peut servir de plateforme | Facile | Le lien entre `div` et “plateforme” reste un peu magique | Ajouter une phrase très courte “HTML structure, CSS positionne” | Haute |
| 1 | Modifier la hauteur | La hauteur change la forme et l’accès au portail | Facile à moyen | On devine un peu trop la solution | Donner un mini-exemple de `height` | Moyenne |
| 2 | Consolidation | Comprendre qu’une petite variation suffit à continuer | Facile | Peu de nouveauté pédagogique visible | Ajouter un rappel de l’objectif de ce niveau | Basse |
| 3 | `px` et `%` | Comprendre les unités de taille et de position | Moyen | L’abstraction est forte pour un premier contact | Ajouter un exemple non interactif “100px = 100 pixels” | Haute |
| 4 | `width` | Savoir qu’on peut élargir une plateforme | Moyen | La consigne reste un peu longue et un peu ouverte | Couper la consigne en deux phrases | Haute |
| 5 | Modifier la hauteur en sautant | Introduire le timing et l’expérimentation | Moyen à difficile | Peut devenir une devinette de timing | Dire clairement qu’il faut changer la hauteur avant d’atterrir | Haute |
| 6 | Plateformes mobiles et `p` vs `div` | Comprendre qu’une balise peut avoir un comportement différent | Difficile | C’est le niveau le plus risqué, car le mécanisme `p` est surprenant | Ajouter un avertissement progressif et un exemple guidé | Haute |
| 7 | Rencontre avec l’ami | Comprendre que le jeu se rapproche de la fin | Facile à moyen | Très peu d’apprentissage explicite | Ajouter une phrase de clôture sur ce qui a été maîtrisé | Basse |
| 8 | Fin du jeu | Reconnaître l’aboutissement de la progression | Facile | Le joueur n’a pas de récapitulatif de ce qu’il a appris | Afficher un petit résumé final des notions | Basse |

## Priority Improvement List

### A. Improvements Very Safe

- Shorten long instructions.
- Clarify “what to do” in each hint.
- Use the same vocabulary consistently for `div`, `p`, `width`, `height`, `px`, `%`.
- Add a short reminder that HTML builds structure and CSS controls appearance.
- Keep the text playful but more direct.

### B. Simple Pedagogical Improvements

- Add one extra hint line before harder levels.
- Add one non-interactive example before the student types.
- Add a short “you learned X” note after completing a level.
- Add a tiny reminder of the current concept at the top of each level.
- Add progressive hints instead of only one hint bubble chain.

### C. Moderate Technical Improvements

- Isolate strings into a small table of texts.
- Separate pedagogical content from level layout progressively.
- Make error states more explicit than a silent reset.
- Improve loading robustness around HTML Imports and the WebComponents polyfill.
- Reduce dependence on very old library versions when practical.

### D. More Ambitious Improvements

- Beginner mode for first-time players.
- Teen mode that explains the learning goal more explicitly.
- Challenge mode with fewer hints.
- Multi-step hint system.
- End-of-level “what you learned” screen.
- Local progress summary across all levels.

## Technical Risks

- HTML Imports are outdated and browser-sensitive.
- The game depends on legacy support files.
- The structure mixes content, layout, and logic.
- The learning feedback on failure is too thin.
- The current codebase is okay for a small game, but not ideal for a modern classroom deployment without a bit of hardening.

## Recommendations

1. Keep the game’s playful identity.
2. Make the learning intention more explicit at the top of each level.
3. Add better feedback when the player is wrong.
4. Preserve the current mechanics and file structure until the content layer is clearer.
5. Only after that, consider more structural refactoring.

## Proposed Work Plan

### Step 1
Micro-text improvements only.

### Step 2
Add progressive hints.

### Step 3
Improve bad-answer feedback.

### Step 4
Add a short pedagogical recap after each level.

### Step 5
Consider a dedicated “15-year-old / beginner” mode.

## Bottom Line

For 15-year-olds, the game is already promising. It becomes much stronger if it stops relying on guesswork and starts giving clearer, smaller, more explicit feedback. The current version is a solid playful base; the next step is to make it teach more clearly without making it feel childish.
