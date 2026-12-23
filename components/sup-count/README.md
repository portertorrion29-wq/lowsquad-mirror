# COMPONENT — sup-count

**What:** A plain count of the sup elements actually on the page it runs on. The script counts every sup element on that page and prints the classes counted from the page itself: total sup elements (sup), sup elements carrying a title attribute, and sup elements carrying text. It is a count of the page's sup elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the sub-count README. Idea #1031.

**Files:** `sup-count.html` (tokenized snippet + counting script) · `sup-count.css` (reference extract — live rules are the `.sup-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the sup cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the sup elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** sup-count is a client-side sup count for one page — it counts how many sup elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SUP instance, prefix `sup-`) + feed.html (working FEED SUP instance, prefix `fsup-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — sup-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the wbr-count component (a plain count of the wbr elements actually on the page it runs on, counted from the page itself; a count of the page's wbr elements only, never a claim anybody read one; saves/sends nothing). Idea #1037 banked in the surge.
