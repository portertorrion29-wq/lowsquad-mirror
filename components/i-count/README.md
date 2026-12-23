# COMPONENT — i-count

**What:** A plain count of the i elements actually on the page it runs on. The script counts every i element on that page and prints the classes counted from the page itself: total i elements (i), i elements carrying a title attribute, and i elements carrying text. It is a count of the page's i elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the b-count README. Idea #1007.

**Files:** `i-count.html` (tokenized snippet + counting script) · `i-count.css` (reference extract — live rules are the `.i-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the i cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the i elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** i-count is a client-side i count for one page — it counts how many i elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE I instance, prefix `i-`) + feed.html (working FEED I instance, prefix `fi-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — i-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the u-count component (a plain count of the u elements actually on the page it runs on, counted from the page itself; a count of the page's u elements only, never a claim anybody read one; saves/sends nothing). Idea #1013 banked in the surge.
