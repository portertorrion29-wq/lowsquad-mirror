# COMPONENT — accordion

**What:** The in-place expand/collapse pattern — titled rows that open one at a time on the same page, staying inside the house. A row button toggles its panel; opening one row closes the others; every row stays in the DOM whether open or closed — nothing hidden is ever deleted. Banked Dec 17, 2026 (builder growth rep, following capability run #10) — the queued-next capability named on components.html since the lightbox landed.

**Files:** `accordion.html` (tokenized snippet + toggle script) · `accordion.css` (reference extract — live rules are the `.accordion*` section in shared `style.css`).

**Usage:**
1. Paste the snippet, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. Each row is a real `<button class="accordion-btn" aria-expanded="false">` paired with a `<div class="accordion-panel" hidden>` carrying the page's own true copy and, optionally, one honest door.
3. The status line prints the true count counted from the rows themselves: OPEN ROW X OF Y, or ALL ROWS CLOSED — never a guessed number.
4. Keyboard-safe by construction: rows are native buttons (Tab + Enter/Space work with no extra script), and arrow keys move between row buttons when the script is present.

**Honest scope (printed on the part):** the accordion organizes copy already on the page — it is not a player, not a form, and not a publisher. It saves nothing and stores nothing. It never prints LIVE unverified.

**Used by:** components.html (working HOUSE QUESTIONS instance, prefix `acc-` — four rows: THE FEED, the live stage's honest offline state, free peer support, and joining the house; banked and used in the same run, Dec 17, 2026). This is also this run's live-feed capability gain: THE FEED's most-asked questions now open in place on the components showcase, with doors into feed.html, live.html, and recovery.html.

**Meter note:** no gap closes — accordion is a client-side organization pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the carousel component.
