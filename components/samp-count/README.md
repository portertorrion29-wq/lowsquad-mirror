# COMPONENT — samp-count

**What:** A plain count of the samp elements actually on the page it runs on. The script counts every samp element on that page and prints the classes counted from the page itself: total samp elements (samp), samp elements carrying a title attribute, and samp elements carrying text. It is a count of the page's samp elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the kbd-count README. Idea #933 banked in the idea surge before building.

**Files:** `samp-count.html` (tokenized snippet + counting script) · `samp-count.css` (reference extract — live rules are the `.samp-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the sample-output cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the samp elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** samp-count is a client-side samp count for one page — it counts how many samp elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SAMPLES instance, prefix `samp-`) + feed.html (working FEED SAMPLES instance, prefix `fsamp-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — samp-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the var-count component (a plain count of the var elements actually on the page it runs on, counted from the page itself; a count of the page's var elements only, never a claim anybody read one; saves/sends nothing).
