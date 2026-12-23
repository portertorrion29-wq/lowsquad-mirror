# COMPONENT — map-count

**What:** A plain count of the map elements actually on the page it runs on. The script counts every map element on that page and prints the classes counted from the page itself: total map elements (map), map elements carrying a title attribute, and map elements carrying a name attribute. It is a count of the page's map elements only; it never claims anybody clicked an image map. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the area-count README. Idea #1125 (banked in the surge; renumbered from #1120, already taken by DATALIST-COUNT — LIVE PAGE INSTANCE).

**Files:** `map-count.html` (tokenized snippet + counting script) · `map-count.css` (reference extract — live rules are the `.map-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the map cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the map elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** map-count is a client-side map count for one page — it counts how many map elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE MAP instance, prefix `mp-`) + feed.html (working FEED MAP instance, prefix `fmp-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — map-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the object-count component (a plain count of the object elements actually on the page it runs on, counted from the page itself; a count of the page's object elements only, never a claim anybody loaded or used one; saves/sends nothing). Idea #1130 banked in the surge.
