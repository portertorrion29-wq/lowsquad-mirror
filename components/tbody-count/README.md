# COMPONENT — tbody-count

**What:** A plain count of the tbody elements actually on the page it runs on. The script counts every tbody element on that page and prints the classes counted from the page itself: total tbody elements (tbody), tbody elements carrying a title attribute, and tbody elements carrying a class attribute. It is a count of the page's tbody elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1340 (builder-capability-expansion-2h run) before building; built Dec 19, 2026 (builder-capability-expansion-2h run, following thead-count #1333).

**Files:** `tbody-count.html` (tokenized snippet + counting script) · `tbody-count.css` (reference extract — live rules are the `.tbody-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the tbody cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the tbody elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** tbody-count is a client-side tbody count for one page — it counts how many tbody elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TBODY instance, prefix `tbd-`) + feed.html (working FEED TBODY instance, prefix `ftbd-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — tbody-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the tfoot-count component (a plain count of the tfoot elements actually on the page it runs on, counted from the page itself; a count of the page's tfoot elements only, never a claim anybody used one; saves/sends nothing). Idea #1347 banked in the surge.
