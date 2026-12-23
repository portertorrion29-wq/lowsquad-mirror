# COMPONENT — output-count

**What:** A plain count of the output elements actually on the page it runs on. The script counts every output element on that page and prints the classes counted from the page itself: total output elements (output), output elements carrying a name attribute, and output elements carrying text. It is a count of the page's output elements only; it never claims anybody read, submitted, or acted on one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the data-count README. Idea #940 banked in the idea surge before building.

**Files:** `output-count.html` (tokenized snippet + counting script) · `output-count.css` (reference extract — live rules are the `.output-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the computed-result cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the output elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** output-count is a client-side output count for one page — it counts how many output elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE OUTPUT instance, prefix `output-`) + feed.html (working FEED OUTPUT instance, prefix `foutput-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — output-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the meter-count component (a plain count of the meter elements actually on the page it runs on, counted from the page itself; a count of the page's meter elements only, never a claim anybody read one; saves/sends nothing).
