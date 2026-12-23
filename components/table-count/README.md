# COMPONENT — table-count

**What:** A plain count of the tables actually on the page it runs on. The script counts every table element on that page and prints the classes counted from the page itself: total tables (table), table rows (tr), header cells (th), and data cells (td). It is a count of the page's tables only; it never claims anybody read, opened, or visited one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the list-count README. Idea #854 banked in the idea surge before building.

**Files:** `table-count.html` (tokenized snippet + counting script) · `table-count.css` (reference extract — live rules are the `.table-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the table cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the tables actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** table-count is a client-side table count for one page — it counts how many tables that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TABLES instance, prefix `tc-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — table-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the figure-count component (a plain count of the figure elements — figure / figcaption — actually on the page it runs on, counted from the page itself; a count of the page's figures only, never a claim anybody viewed one; saves/sends nothing).
