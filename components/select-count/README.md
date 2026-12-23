# COMPONENT — select-count

**What:** A plain count of the select elements actually on the page it runs on. The script counts every select element on that page and prints the classes counted from the page itself: total select elements (select), select elements carrying a title attribute, and select elements carrying text. It is a count of the page's select elements only; it never claims anybody chose an option in one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the input-count README. Idea #1071 (banked in the surge under 1071: the number 1066 named in the input-count README was taken in the surge by a Work Wave card the same day).

**Files:** `select-count.html` (tokenized snippet + counting script) · `select-count.css` (reference extract — live rules are the `.select-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the select cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the select elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** select-count is a client-side select count for one page — it counts how many select elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SELECT instance, prefix `sel-`) + feed.html (working FEED SELECT instance, prefix `fsel-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — select-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the textarea-count component (a plain count of the textarea elements actually on the page it runs on, counted from the page itself; a count of the page's textarea elements only, never a claim anybody typed in one; saves/sends nothing). Idea #1072 banked in the surge.
