# COMPONENT — thead-count

**What:** A plain count of the thead elements actually on the page it runs on. The script counts every thead element on that page and prints the classes counted from the page itself: total thead elements (thead), thead elements carrying a title attribute, and thead elements carrying a class attribute. It is a count of the page's thead elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1333 (builder-update-20min round) before building; built Dec 19, 2026 (builder-update-20min round, following caption-class-count #1326).

**Files:** `thead-count.html` (tokenized snippet + counting script) · `thead-count.css` (reference extract — live rules are the `.thead-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the thead cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the thead elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** thead-count is a client-side thead count for one page — it counts how many thead elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE THEAD instance, prefix `thd-`) + feed.html (working FEED THEAD instance, prefix `fthd-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — thead-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the tbody-count component (a plain count of the tbody elements actually on the page it runs on, counted from the page itself; a count of the page's tbody elements only, never a claim anybody used one; saves/sends nothing). Idea #1340 banked in the surge.
