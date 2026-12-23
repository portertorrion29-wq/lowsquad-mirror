# COMPONENT — th-count

**What:** A plain count of the th elements actually on the page it runs on. The script counts every th element on that page and prints the classes counted from the page itself: total th elements (th), th elements carrying a title attribute, and th elements carrying a class attribute. It is a count of the page's th elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1365 (builder-update-20min round) before building; built Dec 19, 2026 (builder-update-20min round, following td-count #1358).

**Files:** `th-count.html` (tokenized snippet + counting script) · `th-count.css` (reference extract — live rules are the `.th-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the th cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the th elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** th-count is a client-side th count for one page — it counts how many th elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TH instance, prefix `th-`) + feed.html (working FEED TH instance, prefix `fth-`) + live.html (working LIVE TH instance, prefix `lth-`, Idea #1377) + games.html (working GAMES TH instance, prefix `gth-`, Idea #1378). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — th-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the Table Family Poster Strip (Idea #1366, built same round as Idea #1379) — the completed table rung set (thead / tbody / tfoot / tr / td / th) as one poster wall on components.html.
