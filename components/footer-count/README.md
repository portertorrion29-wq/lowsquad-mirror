# COMPONENT — footer-count

**What:** A plain count of the footer elements actually on the page it runs on. The script counts every footer element on that page and prints the classes counted from the page itself: total footer elements (footer), footer elements carrying a title attribute, and footer elements carrying text. It is a count of the page's footer elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1207 (Work Wave hourly); built Dec 19, 2026 (builder-update-20min round, following header-count).

**Files:** `footer-count.html` (tokenized snippet + counting script) · `footer-count.css` (reference extract — live rules are the `.footer-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the footer cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the footer elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** footer-count is a client-side footer count for one page — it counts how many footer elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE FOOTER instance, prefix `ftr-`) + feed.html (working FEED FOOTER instance, prefix `fftr-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — footer-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the nav-count component (a plain count of the nav elements actually on the page it runs on, counted from the page itself; a count of the page's nav elements only, never a claim anybody navigated by one; saves/sends nothing). Idea #1208 banked in the surge.
