# COMPONENT — datalist-count

**What:** A plain count of the datalist elements actually on the page it runs on. The script counts every datalist element on that page and prints the classes counted from the page itself: total datalist elements (datalist), datalist elements carrying a title attribute, and datalist elements carrying text. It is a count of the page's datalist elements only; it never claims anybody chose one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the optgroup-count README. Idea #1118 (banked in the surge).

**Files:** `datalist-count.html` (tokenized snippet + counting script) · `datalist-count.css` (reference extract — live rules are the `.datalist-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the datalist cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the datalist elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** datalist-count is a client-side datalist count for one page — it counts how many datalist elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE DATALIST instance, prefix `dl-`) + feed.html (working FEED DATALIST instance, prefix `fdl-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — datalist-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the area-count component (a plain count of the area elements actually on the page it runs on, counted from the page itself; a count of the page's area elements only, never a claim anybody clicked one; saves/sends nothing). Idea #1119 banked in the surge.
