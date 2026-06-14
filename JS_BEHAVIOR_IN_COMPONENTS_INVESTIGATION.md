# JS Behavior in Components Investigation

## Scope

Investigation of what happens when `#htmlcommand` is injected into `#sandbox` with `innerHTML` / `jQuery.html()` in the local Super Markup World runtime.

## Real runtime behavior observed

### 1) `<script>` via `innerHTML`

- In this runtime, a `<script>` tag inserted through `#htmlcommand` **does execute** after the content is injected into `#sandbox`.
- Proof observed locally:
  - a payload like `<script>window.__smwScript = (window.__smwScript||0) + 1;</script>` incremented a variable in the game window.
  - the script element remained in the sandbox DOM after injection.

### 2) Event attributes on HTML elements

- Event attributes such as `onclick` and `onerror` **do execute**.
- Proof observed locally:
  - `<button onclick="...">` incremented a counter when clicked.
  - `<img src="x" onerror="...">` incremented a counter after load failure.
  - `<a onclick="return false;">` also executed its handler.

### 3) Access to game DOM and globals

- Injected JavaScript can access the game DOM and the same-window globals.
- Proof observed locally:
  - payloads could read `stats.level`.
  - payloads could modify `#htmlcommand`.
  - payloads could set attributes on `#sandbox`.
  - payloads could trigger the live preview by updating `#htmlcommand` and dispatching an `input` event.

### 4) External links and media

- External links and media elements are not inherently blocked by the current injection path.
- Observed behavior:
  - anchor clicks executed their inline handlers.
  - image load failures fired `onerror`.
- That means external resources and navigation-like behavior can become part of the component behavior if JavaScript is allowed.

## Security risks

- Full DOM access from injected JavaScript means the code can:
  - read and modify `stats`
  - rewrite `#sandbox`
  - rewrite `#htmlcommand`
  - trigger or interfere with live preview
  - potentially call game functions or collision helpers if reachable
- Inline handlers and script tags make the current setup unsafe for any student-facing unrestricted mode.
- Because the game runs in the same origin, injected JavaScript is not sandboxed from the game itself.

## Pedagogical risks

- Beginners may confuse HTML structure, CSS styling, and arbitrary JavaScript behavior.
- A “free JavaScript” mode can easily turn into debugging of side effects rather than learning HTML/CSS.
- Errors become harder to reason about because a snippet can change the editor, the sandbox, and the gameplay state at the same time.
- A student could accidentally create a hard-to-recover state by changing `stats.level` or mutating the command box.

## Options compared

### Option A: Interdire tout JavaScript

Pros:

- safest for students
- keeps the lesson focused on HTML/CSS
- avoids game-state corruption

Cons:

- removes experimentation with behavior
- does not use the full expressive power of the local lab

### Option B: Autoriser JavaScript libre uniquement en laboratoire local

Pros:

- useful for a local experimental sandbox
- good for advanced debugging and exploration

Cons:

- unsafe for students
- easy to break the game state
- hard to explain and supervise

### Option C: Créer un système contrôlé avec `data-action`

Pros:

- keeps behavior teachable and predictable
- avoids arbitrary script execution
- can map directly to simple pedagogical actions such as:
  - `bounce`
  - `change-color`
  - `show-message`
  - `toggle-class`

Cons:

- requires a future implementation pass
- more limited than free JavaScript

## Recommendation

### For a local experimental mode

- Allow experimentation only in a clearly marked local lab context.
- Do not present it as a safe student-facing mode.
- Keep it separated from the normal progression.

### For a student-safe version

- Block arbitrary JavaScript.
- Prefer a controlled action system, ideally `data-action`.
- Keep the lesson focused on the relationship between HTML, CSS, and simple predictable behaviors.

## Final recommendation

- **Encadrer**.
- Do not allow free JavaScript in the normal student flow.
- If behavior is introduced pedagogically, use a controlled action layer rather than unrestricted script execution.

## Suggested future path

1. Keep the current local lab as an experimental playground only.
2. For students, define a whitelist of allowed behaviors via `data-action`.
3. Later, map those actions to a small internal behavior registry instead of raw JavaScript.
