# COMPONENT — tfoot-count

**What:** A plain count of the tfoot elements actually on the page it runs on. The script counts every tfoot element on that page and prints the classes counted from the page itself: total tfoot elements (tfoot), tfoot elements carrying a title attribute, and tfoot elements carrying a class attribute. It is a count of the page's tfoot elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1347 (builder-update-20min round) before building; built Dec 19, 2026 (builder-update-20min round, following tbody-count #1340).

**Files:** `tfoot-count.html` (tokenized snippet + counting script) · `tfoot-count.css` (reference extract — live rules are the `.tfoot-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the tfoot cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the tfoot elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** tfoot-count is a client-side tfoot count for one page — it counts how many tfoot elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TFOOT instance, prefix `tbd-`) + feed.html (working FEED TFOOT instance, prefix `ftbd-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — tfoot-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the tr-count component (a plain count of the tr elements actually on the page it runs on, counted from the page itself; a count of the page's tr elements only, never a claim anybody used one; saves/sends nothing). Idea #1352 banked in the surge.
