# COMPONENT — td-count

**What:** A plain count of the td elements actually on the page it runs on. The script counts every td element on that page and prints the classes counted from the page itself: total td elements (td), td elements carrying a title attribute, and td elements carrying a class attribute. It is a count of the page's td elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1358 (builder-update-20min round) before building; built Dec 19, 2026 (builder-update-20min round, following tr-count #1352).

**Files:** `td-count.html` (tokenized snippet + counting script) · `td-count.css` (reference extract — live rules are the `.td-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the td cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the td elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** td-count is a client-side td count for one page — it counts how many td elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TD instance, prefix `td-`) + feed.html (working FEED TD instance, prefix `ftd-`) + live.html (working LIVE TD instance, prefix `ltd-`, Idea #1360) + games.html (working GAMES TD instance, prefix `gtd-`, Idea #1361). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — td-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the th-count component (a plain count of the th elements actually on the page it runs on — total / carrying a title attribute / carrying a class attribute, counted from the page itself; a count of the page's th elements only, never a claim anybody used one; saves/sends nothing). Idea #1365 banked in the surge.
