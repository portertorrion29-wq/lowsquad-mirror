# COMPONENT — area-count

**What:** A plain count of the area elements actually on the page it runs on. The script counts every area element on that page and prints the classes counted from the page itself: total area elements (area), area elements carrying a title attribute, and area elements carrying a class. An area element is a void image-map marker and carries no text, so no text class is counted. It is a count of the page's area elements only; it never claims anybody clicked one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the datalist-count README. Idea #1119 (banked in the surge).

**Files:** `area-count.html` (tokenized snippet + counting script) · `area-count.css` (reference extract — live rules are the `.area-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the area cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the area elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** area-count is a client-side area count for one page — it counts how many area elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE AREA instance, prefix `ar-`) + feed.html (working FEED AREA instance, prefix `far-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — area-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the map-count component (a plain count of the map elements actually on the page it runs on, counted from the page itself; a count of the page's map elements only, never a claim anybody used one; saves/sends nothing). Idea #1120 banked in the surge.

**Href-discipline build (Idea #1301, Dec 19, 2026, builder-update-20min round):** `area-href-count.html` + `area-href-count.css` banked in this folder — total area elements / carrying a title attribute / carrying an href attribute, counted from the page itself only; never a claim anybody used one; saves/sends nothing. Working PAGE AREA-HREF instance on components.html (prefix `ahr-`) + FEED AREA-HREF instance on feed.html (prefix `fahr-`). Both pages carry 0 area elements by raw markup count, counted live by the instances' own scripts. Queued-next: the col-count component (Idea #1307).
