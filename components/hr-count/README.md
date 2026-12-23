# COMPONENT — hr-count

**What:** A plain count of the hr elements actually on the page it runs on. The script counts every hr element on that page and prints the classes counted from the page itself: total hr elements (hr), hr elements carrying a title attribute, and hr elements carrying a class. A hr element is a void thematic-break marker and carries no text, so no text class is counted. It is a count of the page's hr elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the br-count README. Idea #1054.

**Files:** `hr-count.html` (tokenized snippet + counting script) · `hr-count.css` (reference extract — live rules are the `.hr-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the hr cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the hr elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** hr-count is a client-side hr count for one page — it counts how many hr elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE HR instance, prefix `hr-`) + feed.html (working FEED HR instance, prefix `fhr-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — hr-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the input-count component (a plain count of the input elements actually on the page it runs on, counted from the page itself; a count of the page's input elements only, never a claim anybody typed in or submitted one; saves/sends nothing). Idea #1060 banked in the surge.
