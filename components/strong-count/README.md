# COMPONENT — strong-count

**What:** A plain count of the strong elements actually on the page it runs on. The script counts every strong element on that page and prints the classes counted from the page itself: total strong elements (strong), strong elements carrying a title attribute, and strong elements carrying text. It is a count of the page's strong elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the span-count README. Idea #984.

**Files:** `strong-count.html` (tokenized snippet + counting script) · `strong-count.css` (reference extract — live rules are the `.strong-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the strong cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the strong elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** strong-count is a client-side strong count for one page — it counts how many strong elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE STRONG instance, prefix `strong-`) + feed.html (working FEED STRONG instance, prefix `fstrong-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — strong-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the em-count component (a plain count of the em elements actually on the page it runs on, counted from the page itself; a count of the page's em elements only, never a claim anybody read one; saves/sends nothing). Idea #990 banked in the surge.
