# COMPONENT — option-count

**What:** A plain count of the option elements actually on the page it runs on. The script counts every option element on that page and prints the classes counted from the page itself: total option elements (option), option elements carrying a title attribute, and option elements carrying text. It is a count of the page's option elements only; it never claims anybody chose one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the legend-count README. Idea #1101 (banked in the surge).

**Files:** `option-count.html` (tokenized snippet + counting script) · `option-count.css` (reference extract — live rules are the `.option-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the option cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the option elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** option-count is a client-side option count for one page — it counts how many option elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE OPTION instance, prefix `opt-`) + feed.html (working FEED OPTION instance, prefix `fopt-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — option-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the optgroup-count component (a plain count of the optgroup elements actually on the page it runs on, counted from the page itself; a count of the page's optgroup elements only, never a claim anybody chose one; saves/sends nothing). Idea #1107 banked in the surge.
