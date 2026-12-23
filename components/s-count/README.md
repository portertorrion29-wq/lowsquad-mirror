# COMPONENT — s-count

**What:** A plain count of the s elements actually on the page it runs on. The script counts every s element on that page and prints the classes counted from the page itself: total s elements (s), s elements carrying a title attribute, and s elements carrying text. It is a count of the page's s elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the u-count README. Idea #1024.

**Files:** `s-count.html` (tokenized snippet + counting script) · `s-count.css` (reference extract — live rules are the `.s-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the s cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the s elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** s-count is a client-side s count for one page — it counts how many s elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE S instance, prefix `s-`) + feed.html (working FEED S instance, prefix `fs-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — s-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the sub-count component (a plain count of the sub elements actually on the page it runs on, counted from the page itself; a count of the page's sub elements only, never a claim anybody read one; saves/sends nothing). Idea #1025 banked in the surge.
