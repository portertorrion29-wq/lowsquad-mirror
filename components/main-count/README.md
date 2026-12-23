# COMPONENT — main-count

**What:** A plain count of the main elements actually on the page it runs on. The script counts every main element on that page and prints the classes counted from the page itself: total main elements (main), main elements carrying a title attribute, and main elements carrying text. It is a count of the page's main elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1200 (builder-update-20min round); built Dec 19, 2026 (builder-capability-expansion-2h run, following figcaption-count).

**Files:** `main-count.html` (tokenized snippet + counting script) · `main-count.css` (reference extract — live rules are the `.main-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the main cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the main elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** main-count is a client-side main count for one page — it counts how many main elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE MAIN instance, prefix `main-`) + feed.html (working FEED MAIN instance, prefix `fmain-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — main-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the header-count component (a plain count of the header elements actually on the page it runs on, counted from the page itself; a count of the page's header elements only, never a claim anybody read one; saves/sends nothing). Idea #1206 banked in the surge.
