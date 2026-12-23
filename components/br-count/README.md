# COMPONENT — br-count

**What:** A plain count of the br elements actually on the page it runs on. The script counts every br element on that page and prints the classes counted from the page itself: total br elements (br), br elements carrying a title attribute, and br elements carrying a class. A br element is a void line-break marker and carries no text, so no text class is counted. It is a count of the page's br elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the wbr-count README. Idea #1048.

**Files:** `br-count.html` (tokenized snippet + counting script) · `br-count.css` (reference extract — live rules are the `.br-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the br cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the br elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** br-count is a client-side br count for one page — it counts how many br elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE BR instance, prefix `br-`) + feed.html (working FEED BR instance, prefix `fbr-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — br-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the hr-count component (a plain count of the hr elements actually on the page it runs on, counted from the page itself; a count of the page's hr elements only, never a claim anybody read one; saves/sends nothing). Idea #1054 banked in the surge.
