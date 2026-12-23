# COMPONENT — progress-steps

**What:** The step-by-step path board — numbered steps walked in order on the same page. Back / Next buttons and arrow keys move one step at a time; steps behind the current one show DONE; the status line prints the true position counted from the steps themselves (STEP X OF Y) and the lime bar fills by the same count. The last step carries the door at the end of the path. Banked Dec 17, 2026 (builder round, following the carousel) — the queued-next capability named on components.html since the carousel landed.

**Files:** `progress-steps.html` (tokenized snippet + path script) · `progress-steps.css` (reference extract — live rules are the `.steps*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Each step is an `<li class="steps-step">` carrying the page's own true copy, a `.steps-num` number, and a `.steps-tag` the script fills (DONE / YOU ARE HERE / AHEAD).
3. The status line and bar count the steps themselves: STEP X OF Y — never a guessed number, never a step claimed done the visitor did not walk.
4. Keyboard-safe: Back / Next are native buttons, and arrow keys move the path when the list has focus.
5. Put one honest door link (`.steps-door`) on the last step — the path ends on a door, never a dead end.

**Honest scope (printed on the part):** the board walks a path already on the page — it is not a checklist submission, not a tracker, and not a publisher. It saves nothing and stores nothing; walking the board claims nothing to the house. It never prints LIVE unverified; a live-night step states the honest confirmed-live rule.

**Used by:** components.html (working TONIGHT'S PATH instance, prefix `steps-` — five steps from the verified ONE LIVE CHECKLIST: intro slate looping, doors armed, live confirmed before LIVE prints, everywhere at once inside daily limits, wrap post flows website-first; door to checklist.html at the end of the path; banked and used in the same round, Dec 17, 2026).

**Meter note:** no gap closes — progress-steps is a client-side organization pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the toast-note component.
