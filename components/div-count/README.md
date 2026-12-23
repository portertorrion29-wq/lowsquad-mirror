# COMPONENT — div-count

**What:** A plain count of the div elements actually on the page it runs on. The script counts every div element on that page and prints total div, div carrying a title attribute, and div carrying a class attribute, each counted from the page itself. It never claims anybody read or used one. It saves nothing and sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1395 before building; built Dec 19, 2026 (builder-update-20min round, following p-count #1385).

**Files:** `div-count.html` (tokenized snippet + counting script) · `div-count.css` (reference extract — live rules are the `.div-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the div cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the div elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Used by:** components.html (working PAGE DIV instance, prefix `div-`) + feed.html (working FEED DIV instance, prefix `fdiv-`) + live.html (working LIVE DIV instance, prefix `ldiv-`, Idea #1396) + games.html (working GAMES DIV instance, prefix `gdiv-`, Idea #1397). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — div-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the div-count components receipt (Idea #1398).
