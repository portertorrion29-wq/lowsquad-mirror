# COMPONENT — col-count

**What:** A plain count of the col elements actually on the page it runs on. The script counts every col element on that page and prints the classes counted from the page itself: total col elements (col), col elements carrying a title attribute, and col elements carrying a span attribute. A col element is a void table-column marker and carries no text, so no text class is counted. It is a count of the page's col elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1307 (builder-update-20min round) before building; built Dec 19, 2026 (builder-update-20min round, following area-count href variant #1301).

**Files:** `col-count.html` (tokenized snippet + counting script) · `col-count.css` (reference extract — live rules are the `.col-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the col cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the col elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** col-count is a client-side col-element count for one page — it counts how many col elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE COL instance, prefix `col-`) + feed.html (working FEED COL instance, prefix `fcol-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — col-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the colgroup-count component (a plain count of the colgroup elements actually on the page it runs on, counted from the page itself; a count of the page's colgroup elements only, never a claim anybody used one; saves/sends nothing). Idea #1314 banked in the surge.
