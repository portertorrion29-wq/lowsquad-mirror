# COMPONENT — nav-count

**What:** A plain count of the nav elements actually on the page it runs on. The script counts every nav element on that page and prints the classes counted from the page itself: total nav elements (nav), nav elements carrying a title attribute, and nav elements carrying text. It is a count of the page's nav elements only; it never claims anybody navigated by one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1208 (Work Wave hourly); built Dec 19, 2026 (builder-update-20min round, following footer-count).

**Files:** `nav-count.html` (tokenized snippet + counting script) · `nav-count.css` (reference extract — live rules are the `.nav-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the nav cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the nav elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** nav-count is a client-side nav count for one page — it counts how many nav elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE NAV instance, prefix `nav-`) + feed.html (working FEED NAV instance, prefix `fnav-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — nav-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the aside-count component (a plain count of the aside elements actually on the page it runs on, counted from the page itself; a count of the page's aside elements only, never a claim anybody read one; saves/sends nothing). Idea #1209 banked in the surge.
