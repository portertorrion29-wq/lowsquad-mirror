# COMPONENT — textarea-count

**What:** A plain count of the textarea elements actually on the page it runs on. The script counts every textarea element on that page and prints the classes counted from the page itself: total textarea elements (textarea), textarea elements carrying a title attribute, and textarea elements carrying text. It is a count of the page's textarea elements only; it never claims anybody typed in one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the select-count README. Idea #1072 (banked in the surge).

**Files:** `textarea-count.html` (tokenized snippet + counting script) · `textarea-count.css` (reference extract — live rules are the `.textarea-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the textarea cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the textarea elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** textarea-count is a client-side textarea count for one page — it counts how many textarea elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TEXTAREA instance, prefix `ta-`) + feed.html (working FEED TEXTAREA instance, prefix `fta-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — textarea-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the label-count component (a plain count of the label elements actually on the page it runs on, counted from the page itself; a count of the page's label elements only, never a claim anybody used one; saves/sends nothing). Idea #1078 banked in the surge.
