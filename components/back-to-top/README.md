# COMPONENT — back-to-top

**What:** The small return door — a floating button that stays hidden until a visitor has scrolled deep into a long page (past 600px), then appears in place and carries them back to the top of the SAME page. The demo status line counts the returns made this visit, counted from the returns themselves. Banked Dec 17, 2026 (builder round, following toast-note) — the queued-next capability named on components.html since toast-note landed, and the component the #488 spec card described.

**Files:** `back-to-top.html` (tokenized snippet + scroll script) · `back-to-top.css` (reference extract — live rules are the `.backtop*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Point `{{STATUS_ID}}` at the demo status line on the host card, or remove the status wiring where no demo card exists.
3. The button may only promise a return to the top of the same page. Never write that it navigates elsewhere, opens a door, submits anything, or reaches the house — this part has no server behind it.
4. Keyboard-safe: a native button; smooth scroll is disabled when the visitor prefers reduced motion.

**Honest scope (printed on the part):** the door returns a visitor to the top of the page they are already on. It is not navigation, not a tracker, and not a publisher. It saves nothing and stores nothing past the visit; the return count resets when the page closes. It never prints LIVE unverified.

**Used by:** components.html (working HOUSE RETURN instance, prefix `backtop-` — the floating return door on the components showcase itself; banked and used in the same round, Dec 17, 2026).

**Meter note:** no gap closes — back-to-top is a client-side navigation pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the skip-to-content component.
