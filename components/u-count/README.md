# COMPONENT — u-count

**What:** A plain count of the u elements actually on the page it runs on. The script counts every u element on that page and prints the classes counted from the page itself: total u elements (u), u elements carrying a title attribute, and u elements carrying text. It is a count of the page's u elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-capability-expansion-2h run) — the queued-next named in the i-count README. Idea #1013.

**Files:** `u-count.html` (tokenized snippet + counting script) · `u-count.css` (reference extract — live rules are the `.u-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the u cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the u elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** u-count is a client-side u count for one page — it counts how many u elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE U instance, prefix `u-`) + feed.html (working FEED U instance, prefix `fu-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — u-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the s-count component (a plain count of the s elements actually on the page it runs on, counted from the page itself; a count of the page's s elements only, never a claim anybody read one; saves/sends nothing). Idea #1024 banked in the surge.
