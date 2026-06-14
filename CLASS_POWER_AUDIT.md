# Class Power Audit

## Executive Summary

SuperMarkupWorld already uses CSS classes as a gameplay language.

Some classes are purely visual, some are physics-related, and some directly drive win/lose logic.
That makes the idea of class-as-power very strong pedagogically, but also risky if added carelessly.

The current codebase already proves one key pattern:

- `class` is not just style
- `class` can mean behavior
- `class` can control collision, animation, danger, victory, and friend interactions

## Existing class categories

### 1. Gameplay-critical classes

These classes are currently interpreted by the engine or collision system:

- `obstacle`
- `goal`
- `friend`
- `deathfield`

These classes are not just visual labels. They alter gameplay directly.

### 2. Movement / animation classes

These classes are mostly visual or motion-related:

- `move-up-down`
- `move-up-down-alt`
- `move-left-right`

These are ideal candidates for “power-like” teaching because they already read like abilities.

### 3. Surface / environment classes

These classes affect appearance and, indirectly, collision behavior:

- `platform`
- `platform-no-bottom`
- `wall`
- `wallleft`
- `wallright`
- `water`
- `lava`

### 4. Purely presentational helper classes

These appear to be mostly visual helpers, not core gameplay rules:

- `faded`
- `overlay`
- other UI-specific classes in the interface

## What changes gameplay today

### `js/engine.js`

The engine currently checks class names directly:

- `deathfield` -> reset / death
- `friend` -> end state / story outcome
- `goal` -> level complete

### `js/input.js`

When HTML is injected into `#sandbox`, the game automatically adds classes:

- `div` -> `platform obstacle`
- `p` -> `platform obstacle move-up-down`
- `span` -> `platform-no-bottom obstacle`
- `a` -> no extra gameplay class
- `img` -> no extra gameplay class

That means the injected element’s tag already influences gameplay behavior.

## Current level observations

### Levels 0 to 8

- `goal` is present on the target in multiple levels.
- `friend` appears in level 7 and 8.
- `water` and `deathfield` appear in level 8.
- `move-up-down` is used by moving platform-like elements.

### Experimental level 9

Level 9 currently focuses on HTML-in-the-world behavior and uses the same underlying world rules.

It is a good laboratory for learning, but not yet a safe student-facing playground for unrestricted behavior.

## Can we add safe power classes?

Yes, but only if they are introduced carefully and mapped to a controlled rule set.

### Good candidates for future class powers

- `flying`
- `invincible`
- `fast`
- `swimmer`
- `ghost`
- `light`
- `magnet`
- `debugger`

These are good because they are easy to explain to students.

### But they should not be added as raw free-form powers yet

If added directly to the current runtime, they could collide with existing class logic or be ignored silently.

## Recommended classification for future work

### A. Safe visual-only classes

Use these for teaching style without changing gameplay:

- `highlighted`
- `selected`
- `alert`
- `muted`

### B. Controlled power classes

Use these only if the engine explicitly understands them:

- `flying`
- `invincible`
- `fast`
- `swimmer`
- `ghost`

### C. Reserved gameplay classes

Do not use these casually as “player powers” because they already carry engine meaning:

- `obstacle`
- `goal`
- `friend`
- `deathfield`
- `platform`
- `platform-no-bottom`
- `water`
- `lava`

## Pedagogical recommendation

The “class as power” idea is excellent for learning, but it should be taught in layers:

1. class as CSS label
2. class as behavior hint
3. class as controlled power
4. class as engine-recognized ability

This keeps the learner from assuming every class is automatically safe or visual only.

## Risk assessment

### If we reuse existing gameplay classes

- risk of accidental collisions
- risk of confusing the learner
- risk of breaking win/lose logic

### If we invent new classes but do nothing in the engine

- safe, but visually or behaviorally ineffective
- could confuse the learner because nothing happens

### If we add engine support later

- safest pedagogically
- strongest long-term option
- requires a deliberate design pass

## Recommended next step

Create a future audit / design pass for a controlled “power class” system that:

- separates visual classes from behavior classes
- keeps reserved gameplay classes untouched
- uses a whitelist of approved powers
- teaches the distinction between tag, id, class, CSS, and ability

## Final recommendation

The best path is:

- keep existing gameplay classes reserved
- add new power classes only through a controlled design
- avoid free-form class behavior in the student-facing mode until the engine explicitly supports it

This makes the “class = power” idea both pedagogically strong and technically safe.
