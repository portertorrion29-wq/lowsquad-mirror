# COMPONENT — bdi-count

**What:** A plain count of the bdi elements actually on the page it runs on. The script counts every bdi element on that page and prints the classes counted from the page itself: total bdi elements (bdi), bdi elements carrying a class, and bdi elements carrying text. It is a count of the page's bdi elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 (builder-update-20min round) — the queued-next named in the pre-count-receipt README. Idea #1522 banked in the idea surge before building.

**Files:** `bdi-count.html` (tokenized snippet + counting script) · `bdi-count.css` (reference extract — live rules are the `.bdi-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the bidirectional-isolation block belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the bdi elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** bdi-count is a client-side bdi count for one page — it counts how many bdi elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE BDI instance, prefix `bdi-`) + feed.html (working FEED BDI instance, prefix `fbdi-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — bdi-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the bdo-count component (Idea #1528; a plain count of the bdo elements actually on the page it runs on, counted from the page itself; a count of the page's bdo elements only, never a claim anybody read one; saves/sends nothing).
