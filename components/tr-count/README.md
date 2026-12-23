# COMPONENT — tr-count

**What:** A plain count of the tr elements actually on the page it runs on. The script counts every tr element on that page and prints the classes counted from the page itself: total tr elements (tr), tr elements carrying a title attribute, and tr elements carrying a class attribute. It is a count of the page's tr elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1352 (builder-update-20min round) before building; built Dec 19, 2026 (builder-update-20min round, following tfoot-count #1342).

**Files:** `tr-count.html` (tokenized snippet + counting script) · `tr-count.css` (reference extract — live rules are the `.tr-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the tr cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the tr elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** tr-count is a client-side tr count for one page — it counts how many tr elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TR instance, prefix `tr-`) + feed.html (working FEED TR instance, prefix `ftr-`) + live.html (working LIVE TR instance, prefix `ltr-`, Idea #1353) + games.html (working GAMES TR instance, prefix `gtr-`, Idea #1354). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — tr-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the td-count component (a plain count of the td elements actually on the page it runs on, counted from the page itself; a count of the page's td elements only, never a claim anybody used one; saves/sends nothing). Idea #1358 banked in the surge.
