# COMPONENT — p-count

**What:** A plain count of the p elements actually on the page it runs on. The script counts every p element on that page and prints the classes counted from the page itself: total p elements (p), p elements carrying a title attribute, and p elements carrying a class attribute. It is a count of the page's p elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1385 (builder-update-20min round) before building; built Dec 19, 2026 (builder-update-20min round, following th-count #1365).

**Files:** `p-count.html` (tokenized snippet + counting script) · `p-count.css` (reference extract — live rules are the `.p-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the p cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the p elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** p-count is a client-side p count for one page — it counts how many p elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE P instance, prefix `par-`) + feed.html (working FEED P instance, prefix `fpar-`) + live.html (working LIVE P instance, prefix `lpar-`, Idea #1386) + games.html (working GAMES P instance, prefix `gpar-`, Idea #1387). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — p-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a fresh counting-family rung to be banked next round (receipt Idea #1388 banked in the surge).
