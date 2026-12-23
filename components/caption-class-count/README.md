# COMPONENT — caption-class-count

**What:** A plain count of the caption elements actually on the page it runs on, in the class discipline. The script counts every caption element on that page and prints the classes counted from the page itself: total caption elements (caption), caption elements carrying a title attribute, and caption elements carrying a class attribute. It is a count of the page's caption elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1326 (builder-update-20min round) before building; built Dec 19, 2026 (builder-update-20min round, following colgroup-count #1314). Distinct from caption-count (Idea #1188), which counts total / title attribute / text — this variant counts total / title attribute / class attribute.

**Files:** `caption-class-count.html` (tokenized snippet + counting script) · `caption-class-count.css` (reference extract — live rules are the `.caption-class-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the caption cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the caption elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** caption-class-count is a client-side caption count for one page — it counts how many caption elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE CAPTION (CLASS) instance, prefix `ccap-`) + feed.html (working FEED CAPTION (CLASS) instance, prefix `fccap-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — caption-class-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the thead-count component (a plain count of the thead elements actually on the page it runs on, counted from the page itself; a count of the page's thead elements only, never a claim anybody used one; saves/sends nothing). Idea #1333 banked in the surge.
