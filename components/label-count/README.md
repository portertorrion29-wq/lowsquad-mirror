# COMPONENT — label-count

**What:** A plain count of the label elements actually on the page it runs on. The script counts every label element on that page and prints the classes counted from the page itself: total label elements (label), label elements carrying a title attribute, and label elements carrying text. It is a count of the page's label elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the textarea-count README. Idea #1078 (banked in the surge).

**Files:** `label-count.html` (tokenized snippet + counting script) · `label-count.css` (reference extract — live rules are the `.label-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the label cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the label elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** label-count is a client-side label count for one page — it counts how many label elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE LABEL instance, prefix `lab-`) + feed.html (working FEED LABEL instance, prefix `flab-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — label-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the fieldset-count component (a plain count of the fieldset elements actually on the page it runs on, counted from the page itself; a count of the page's fieldset elements only, never a claim anybody used one; saves/sends nothing). Idea #1084 banked in the surge.
