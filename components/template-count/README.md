# COMPONENT — template-count

**What:** A plain count of the template elements actually on the page it runs on. The script counts every template element on that page and prints the classes counted from the page itself: total template elements (template), template elements carrying a title attribute, and template elements carrying an id attribute. It is a count of the page's template elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the track-count README. Idea #1164 (banked in the surge; named under #1159 in the track-count README, a number already taken there by the audio-count component — renumbered, component unchanged).

**Files:** `template-count.html` (tokenized snippet + counting script) · `template-count.css` (reference extract — live rules are the `.template-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the template cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the template elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** template-count is a client-side template count for one page — it counts how many template elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TEMPLATE instance, prefix `tpl-`) + feed.html (working FEED TEMPLATE instance, prefix `ftpl-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — template-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the slot-count component (a plain count of the slot elements actually on the page it runs on, counted from the page itself; a count of the page's slot elements only, never a claim anybody used one; saves/sends nothing). Idea #1165 banked in the surge.
