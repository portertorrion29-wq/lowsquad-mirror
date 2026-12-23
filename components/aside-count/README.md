# COMPONENT — aside-count

**What:** A plain count of the aside elements actually on the page it runs on. The script counts every aside element on that page and prints the classes counted from the page itself: total aside elements (aside), aside elements carrying a title attribute, and aside elements carrying text. It is a count of the page's aside elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1209 (Work Wave hourly); built Dec 19, 2026 (builder-update-20min round, following nav-count).

**Files:** `aside-count.html` (tokenized snippet + counting script) · `aside-count.css` (reference extract — live rules are the `.aside-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the aside cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the aside elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** aside-count is a client-side aside count for one page — it counts how many aside elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE ASIDE instance, prefix `aside-`) + feed.html (working FEED ASIDE instance, prefix `faside-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — aside-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the picture-count component (a plain count of the picture elements actually on the page it runs on, counted from the page itself; a count of the page's picture elements only, never a claim anybody viewed one; saves/sends nothing). Idea #1210 banked in the surge.
