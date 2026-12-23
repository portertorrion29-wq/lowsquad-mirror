# COMPONENT — details-count

**What:** A plain count of the details elements actually on the page it runs on. The script counts every details element on that page and prints the classes counted from the page itself: total details elements (details), details elements carrying an open attribute, and details elements carrying a summary element. It is a count of the page's details elements only; it never claims anybody opened or read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-capability-expansion-2h run) — the queued-next named in the time-count README. Idea #877 banked in the idea surge before building.

**Files:** `details-count.html` (tokenized snippet + counting script) · `details-count.css` (reference extract — live rules are the `.details-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the disclosure cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the details elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** details-count is a client-side details count for one page — it counts how many details elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE DETAILS instance, prefix `det-`) + feed.html (working FEED DETAILS instance, prefix `fdet-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — details-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the landmark-count component (a plain count of the landmark elements actually on the page it runs on — header, nav, main, footer, aside — counted from the page itself; a count of the page's landmarks only, never a claim anybody used one; saves/sends nothing).
