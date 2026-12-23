# COMPONENT — object-count

**What:** A plain count of the object elements actually on the page it runs on. The script counts every object element on that page and prints the classes counted from the page itself: total object elements (object), object elements carrying a title attribute, and object elements carrying a data attribute. It is a count of the page's object elements only; it never claims anybody loaded or used one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the map-count README. Idea #1130 (banked in the surge).

**Files:** `object-count.html` (tokenized snippet + counting script) · `object-count.css` (reference extract — live rules are the `.object-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the object cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the object elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** object-count is a client-side object count for one page — it counts how many object elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE OBJECT instance, prefix `obj-`) + feed.html (working FEED OBJECT instance, prefix `fobj-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — object-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the param-count component (a plain count of the param elements actually on the page it runs on, counted from the page itself; a count of the page's param elements only, never a claim anybody loaded or used one; saves/sends nothing). Idea #1141 banked in the surge.
