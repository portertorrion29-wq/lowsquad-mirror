# COMPONENT — em-count

**What:** A plain count of the em elements actually on the page it runs on. The script counts every em element on that page and prints the classes counted from the page itself: total em elements (em), em elements carrying a title attribute, and em elements carrying text. It is a count of the page's em elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the strong-count README. Idea #990.

**Files:** `em-count.html` (tokenized snippet + counting script) · `em-count.css` (reference extract — live rules are the `.em-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the em cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the em elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** em-count is a client-side em count for one page — it counts how many em elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE EM instance, prefix `em-`) + feed.html (working FEED EM instance, prefix `fem-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — em-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the b-count component (a plain count of the b elements actually on the page it runs on, counted from the page itself; a count of the page's b elements only, never a claim anybody read one; saves/sends nothing). Idea #1001 banked in the surge.
