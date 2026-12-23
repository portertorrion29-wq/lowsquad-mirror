# COMPONENT — article-count

**What:** A plain count of the articles actually on the page it runs on. The script counts every article element on that page and prints the classes counted from the page itself: total articles, articles carrying an id, articles carrying a class, and articles carrying a heading. It is a count of the page's articles only; it never claims anybody read, opened, or visited one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the section-count README. Idea #842 banked in the idea surge before building.

**Files:** `article-count.html` (tokenized snippet + counting script) · `article-count.css` (reference extract — live rules are the `.article-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the article cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the articles actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** article-count is a client-side article count for one page — it counts how many articles that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE ARTICLES instance, prefix `ac-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — article-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the list-count component (a plain count of the list elements — ul / ol / li — actually on the page it runs on, counted from the page itself; a count of the page's lists only, never a claim anybody read one; saves/sends nothing).
