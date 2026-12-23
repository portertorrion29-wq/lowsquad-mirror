# COMPONENT — toast-note

**What:** The small in-page confirmation note — when a visitor taps something on their own device, a note appears in place, says plainly what just happened on that device, and dismisses itself (auto-dismiss after a few seconds, close button, Esc). One note at a time. The status line counts the notes shown this visit, counted from the notes themselves. Banked Dec 17, 2026 (builder round, following progress-steps) — the queued-next capability named on components.html since progress-steps landed.

**Files:** `toast-note.html` (tokenized snippet + note script) · `toast-note.css` (reference extract — live rules are the `.toast*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Each trigger is a native button carrying `data-toast-msg` — the exact plain words the note will say.
3. The note text may only state what happened on the visitor's own device. Never write that anything reached the house, was submitted, was saved server-side, or was seen by the crew — this part has no server behind it.
4. Keyboard-safe: triggers are native buttons, Esc closes the note, and the note is a `role="status"` live region so assistive tech hears it.
5. Pair it with the house's other on-device parts (section-stacker, filter-chips, streaks, queues) wherever a silent on-device change needs a spoken confirmation.

**Honest scope (printed on the part):** the note confirms an on-device event only. It is not a submission receipt, not a tracker, and not a publisher. It saves nothing and stores nothing past the visit; the shown-count resets when the page closes. It never prints LIVE unverified.

**Used by:** components.html (working HOUSE NOTE instance, prefix `toast-` — three honest demo notes: the welcome note, the on-device-only note, and the door note pointing at THE FEED; banked and used in the same round, Dec 17, 2026).

**Meter note:** no gap closes — toast-note is a client-side confirmation pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the back-to-top component.
