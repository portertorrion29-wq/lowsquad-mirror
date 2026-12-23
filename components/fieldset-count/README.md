# COMPONENT — fieldset-count

**What:** A plain count of the fieldset elements actually on the page it runs on. The script counts every fieldset element on that page and prints the classes counted from the page itself: total fieldset elements (fieldset), fieldset elements carrying a title attribute, and fieldset elements carrying text. It is a count of the page's fieldset elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the label-count README. Idea #1084 (banked in the surge).

**Files:** `fieldset-count.html` (tokenized snippet + counting script) · `fieldset-count.css` (reference extract — live rules are the `.fieldset-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the fieldset cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the fieldset elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** fieldset-count is a client-side fieldset count for one page — it counts how many fieldset elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE FIELDSET instance, prefix `fs-`) + feed.html (working FEED FIELDSET instance, prefix `ffs-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — fieldset-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the legend-count component (a plain count of the legend elements actually on the page it runs on, counted from the page itself; a count of the page's legend elements only, never a claim anybody used one; saves/sends nothing). Idea #1095 banked in the surge.
