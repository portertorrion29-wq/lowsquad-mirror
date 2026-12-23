# COMPONENT — optgroup-count

**What:** A plain count of the optgroup elements actually on the page it runs on. The script counts every optgroup element on that page and prints the classes counted from the page itself: total optgroup elements (optgroup), optgroup elements carrying a title attribute, and optgroup elements carrying text. It is a count of the page's optgroup elements only; it never claims anybody chose one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-capability-expansion-2h run) — the queued-next named in the option-count README. Idea #1107 (banked in the surge).

**Files:** `optgroup-count.html` (tokenized snippet + counting script) · `optgroup-count.css` (reference extract — live rules are the `.optgroup-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the optgroup cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the optgroup elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** optgroup-count is a client-side optgroup count for one page — it counts how many optgroup elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE OPTGROUP instance, prefix `og-`) + feed.html (working FEED OPTGROUP instance, prefix `fog-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — optgroup-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the datalist-count component (a plain count of the datalist elements actually on the page it runs on, counted from the page itself; a count of the page's datalist elements only, never a claim anybody chose one; saves/sends nothing). Idea #1118 banked in the surge.
