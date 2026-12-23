# COMPONENT — figcaption-count

**What:** A plain count of the figcaption elements actually on the page it runs on. The script counts every figcaption element on that page and prints the classes counted from the page itself: total figcaption elements (figcaption), figcaption elements carrying a title attribute, and figcaption elements carrying text. It is a count of the page's figcaption elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1194 (builder-update-20min round); built Dec 19, 2026 (builder-update-20min round, following caption-count).

**Files:** `figcaption-count.html` (tokenized snippet + counting script) · `figcaption-count.css` (reference extract — live rules are the `.figcaption-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the figcaption cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the figcaption elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** figcaption-count is a client-side figcaption count for one page — it counts how many figcaption elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE FIGCAPTION instance, prefix `fig-`) + feed.html (working FEED FIGCAPTION instance, prefix `ffig-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — figcaption-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the main-count component (a plain count of the main elements actually on the page it runs on, counted from the page itself; a count of the page's main elements only, never a claim anybody read one; saves/sends nothing). Idea #1200 banked in the surge.
