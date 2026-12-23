# COMPONENT — section-count

**What:** A plain count of the sections actually on the page it runs on. The script counts every section element on that page and prints the classes counted from the page itself: total sections, sections carrying an id, sections carrying a class, and sections carrying a heading. It is a count of the page's sections only; it never claims anybody read, opened, or visited one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (home-base-build-advance-daily) — the queued-next named in the heading-count README.

**Files:** `section-count.html` (tokenized snippet + counting script) · `section-count.css` (reference extract — live rules are the `.section-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the section cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the sections actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** section-count is a client-side section count for one page — it counts how many sections that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SECTIONS instance, prefix `sc-`) + feed.html (working FEED SECTIONS instance, prefix `fsc-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — section-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the article-count component (a plain count of the article elements actually on the page it runs on, counted from the page itself; a count of the page's articles only, never a claim anybody read one; saves/sends nothing).
