# COMPONENT — pre-count

**What:** A plain count of the pre elements actually on the page it runs on. The script counts every pre element on that page and prints the classes counted from the page itself: total pre elements (pre), pre elements carrying a class, and pre elements carrying text. It is a count of the page's pre elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 (builder-update-20min round) — the queued-next named in the kbd-count-receipt README. Idea #1519 banked in the idea surge before building.

**Files:** `pre-count.html` (tokenized snippet + counting script) · `pre-count.css` (reference extract — live rules are the `.pre-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the preformatted block belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the pre elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** pre-count is a client-side pre count for one page — it counts how many pre elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE PRE instance, prefix `pre-`) + feed.html (working FEED PRE instance, prefix `fpre-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — pre-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the bdi-count component (Idea #1522; a plain count of the bdi elements actually on the page it runs on, counted from the page itself; a count of the page's bdi elements only, never a claim anybody read one; saves/sends nothing).
