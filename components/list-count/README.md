# COMPONENT — list-count

**What:** A plain count of the lists actually on the page it runs on. The script counts every list element on that page and prints the classes counted from the page itself: total lists (ul + ol), unordered lists, ordered lists, and total list items (li). It is a count of the page's lists only; it never claims anybody read, opened, or visited one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the article-count README. Idea #848 banked in the idea surge before building.

**Files:** `list-count.html` (tokenized snippet + counting script) · `list-count.css` (reference extract — live rules are the `.list-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the list cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the lists actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** list-count is a client-side list count for one page — it counts how many lists that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE LISTS instance, prefix `lc-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — list-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the table-count component (a plain count of the table elements — table / tr / th / td — actually on the page it runs on, counted from the page itself; a count of the page's tables only, never a claim anybody read one; saves/sends nothing).
