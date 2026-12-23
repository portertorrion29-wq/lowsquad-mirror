# COMPONENT — progress-count

**What:** A plain count of the progress elements actually on the page it runs on. The script counts every progress element on that page and prints the classes counted from the page itself: total progress elements (progress), progress elements carrying a value attribute, and progress elements carrying text. It is a count of the page's progress elements only; it never claims anybody read, understood, or acted on a progress bar. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the meter-count README. Idea #959 banked in the idea surge before building.

**Files:** `progress-count.html` (tokenized snippet + counting script) · `progress-count.css` (reference extract — live rules are the `.progress-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the progress cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the progress elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** progress-count is a client-side progress count for one page — it counts how many progress elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE PROGRESS instance, prefix `progress-`) + feed.html (working FEED PROGRESS instance, prefix `fprogress-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — progress-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the mark-count component (a plain count of the mark elements actually on the page it runs on, counted from the page itself; a count of the page's mark elements only, never a claim anybody read one; saves/sends nothing).
