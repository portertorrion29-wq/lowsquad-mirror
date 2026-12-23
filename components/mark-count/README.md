# COMPONENT — mark-count

**What:** A plain count of the mark elements actually on the page it runs on. The script counts every mark element on that page and prints the classes counted from the page itself: total mark elements (mark), and mark elements carrying text. It is a count of the page's mark elements only; it never claims anybody read, noticed, or acted on a highlight. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the progress-count README. Idea #960 banked in the idea surge before building.

**Files:** `mark-count.html` (tokenized snippet + counting script) · `mark-count.css` (reference extract — live rules are the `.mark-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the highlight cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the mark elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** mark-count is a client-side mark count for one page — it counts how many mark elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE MARK instance, prefix `mark-`) + feed.html (working FEED MARK instance, prefix `fmark-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — mark-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the code-count component (a plain count of the code elements actually on the page it runs on, counted from the page itself; a count of the page's code elements only, never a claim anybody read one; saves/sends nothing).
