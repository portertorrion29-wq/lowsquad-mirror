# COMPONENT — legend-count

**What:** A plain count of the legend elements actually on the page it runs on. The script counts every legend element on that page and prints the classes counted from the page itself: total legend elements (legend), legend elements carrying a title attribute, and legend elements carrying text. It is a count of the page's legend elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the fieldset-count README. Idea #1095 (banked in the surge).

**Files:** `legend-count.html` (tokenized snippet + counting script) · `legend-count.css` (reference extract — live rules are the `.legend-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the legend cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the legend elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** legend-count is a client-side legend count for one page — it counts how many legend elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE LEGEND instance, prefix `leg-`) + feed.html (working FEED LEGEND instance, prefix `fleg-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — legend-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the option-count component (a plain count of the option elements actually on the page it runs on, counted from the page itself; a count of the page's option elements only, never a claim anybody chose one; saves/sends nothing). Idea #1101 banked in the surge.
