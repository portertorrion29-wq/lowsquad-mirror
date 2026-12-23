# COMPONENT — door-count

**What:** A plain count of the house doors actually on the page it runs on. The script counts the distinct house doors — links to real house pages (relative .html hrefs) — actually on that page and prints that plain count. It is a count of the page's doors only; it never claims anybody opened a door, visited a page, or went anywhere. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round, capability run #29) — the queued-next named in the word-count README. Idea #785 banked in the idea surge before building.

**Files:** `door-count.html` (tokenized snippet + counting script) · `door-count.css` (reference extract — live rules are the `.door-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the door cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the distinct house doors actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** door-count is a client-side door count for one page — it counts how many distinct house pages that page doors to and claims nothing about any visitor.

**Used by:** components.html (working PAGE DOORS instance, prefix `dc-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — door-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the link-count component (a plain count of every link actually on the page it runs on — house doors and official outside doors together, each class counted from the page itself; a count of the page's links only, never a claim anybody followed one; saves/sends nothing).
