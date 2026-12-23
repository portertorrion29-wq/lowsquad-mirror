# COMPONENT — meter-count

**What:** A plain count of the meter elements actually on the page it runs on. The script counts every meter element on that page and prints the classes counted from the page itself: total meter elements (meter), meter elements carrying a value attribute, and meter elements carrying text. It is a count of the page's meter elements only; it never claims anybody read, understood, or acted on a gauge. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the output-count README. Idea #950 banked in the idea surge before building.

**Files:** `meter-count.html` (tokenized snippet + counting script) · `meter-count.css` (reference extract — live rules are the `.meter-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the gauge cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the meter elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** meter-count is a client-side meter count for one page — it counts how many meter elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE METER instance, prefix `meter-`) + feed.html (working FEED METER instance, prefix `fmeter-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — meter-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the progress-count component (a plain count of the progress elements actually on the page it runs on, counted from the page itself; a count of the page's progress elements only, never a claim anybody read one; saves/sends nothing).
