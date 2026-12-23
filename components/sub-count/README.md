# COMPONENT — sub-count

**What:** A plain count of the sub elements actually on the page it runs on. The script counts every sub element on that page and prints the classes counted from the page itself: total sub elements (sub), sub elements carrying a title attribute, and sub elements carrying text. It is a count of the page's sub elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the s-count README. Idea #1025.

**Files:** `sub-count.html` (tokenized snippet + counting script) · `sub-count.css` (reference extract — live rules are the `.sub-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the sub cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the sub elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** sub-count is a client-side sub count for one page — it counts how many sub elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SUB instance, prefix `sub-`) + feed.html (working FEED SUB instance, prefix `fsub-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — sub-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the sup-count component (a plain count of the sup elements actually on the page it runs on, counted from the page itself; a count of the page's sup elements only, never a claim anybody read one; saves/sends nothing). Idea #1031 banked in the surge.
