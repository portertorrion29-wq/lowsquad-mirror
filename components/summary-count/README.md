# COMPONENT — summary-count

**What:** A plain count of the summary elements actually on the page it runs on. The script counts every summary element on that page and prints the classes counted from the page itself: total summary elements (summary), summary elements carrying a title attribute, and summary elements carrying text. It is a count of the page's summary elements only; it never claims anybody opened or read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1183 (Work Wave hourly); built Dec 19, 2026 (builder-update-20min round, following dialog-count). Note: Idea #1177 details-count, named queued-next in the dialog-count README, was already built Dec 18, 2026 as Idea #877 — so this round builds the next unbuilt rung, summary-count.

**Files:** `summary-count.html` (tokenized snippet + counting script) · `summary-count.css` (reference extract — live rules are the `.summary-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the summary cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the summary elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** summary-count is a client-side summary count for one page — it counts how many summary elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SUMMARY instance, prefix `sum-`) + feed.html (working FEED SUMMARY instance, prefix `fsum-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — summary-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the caption-count component (a plain count of the caption elements actually on the page it runs on, counted from the page itself; a count of the page's caption elements only, never a claim anybody read one; saves/sends nothing). Idea #1188 banked in the surge.
