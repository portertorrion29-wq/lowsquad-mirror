# COMPONENT — word-count

**What:** A plain count of the words actually on the page it runs on. The script counts the words in the page's own visible text and prints that plain count with no minutes attached. It is a count of the page — its size — never a claim that anybody read it, spent any time on it, or finished anything. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round, capability run #28) — the queued-next named in the reading-time README. Idea #779 banked in the idea surge before building.

**Files:** `word-count.html` (tokenized snippet + counting script) · `word-count.css` (reference extract — live rules are the `.word-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the size cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the words actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** word-count is a client-side page-size count for one page — it counts how many words that page holds and claims nothing about any reader.

**Used by:** components.html (working PAGE COUNT instance, prefix `wc-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — word-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the door-count component (a plain count of the house doors — links to real house pages — actually on the page it runs on, counted from the page itself; a count of the page's doors only, never a claim anybody opened one; saves/sends nothing).
