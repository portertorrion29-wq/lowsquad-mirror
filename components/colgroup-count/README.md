# COMPONENT — colgroup-count

**What:** A plain count of the colgroup elements actually on the page it runs on. The script counts every colgroup element on that page and prints the classes counted from the page itself: total colgroup elements (colgroup), colgroup elements carrying a title attribute, and colgroup elements carrying a span attribute. It is a count of the page's colgroup elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1314 (builder-update-20min round) before building; built Dec 19, 2026 (builder-update-20min round, following col-count #1307).

**Files:** `colgroup-count.html` (tokenized snippet + counting script) · `colgroup-count.css` (reference extract — live rules are the `.colgroup-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the colgroup cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the colgroup elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** colgroup-count is a client-side colgroup-element count for one page — it counts how many colgroup elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE COLGROUP instance, prefix `colg-`) + feed.html (working FEED COLGROUP instance, prefix `fcolg-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — colgroup-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the caption-count component (a plain count of the caption elements actually on the page it runs on, counted from the page itself; a count of the page's caption elements only, never a claim anybody used one; saves/sends nothing). Idea #1326 banked in the surge.
