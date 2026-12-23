# COMPONENT — q-count

**What:** A plain count of the q elements actually on the page it runs on. The script counts every q element on that page and prints the classes counted from the page itself: total q elements (q), q elements carrying a cite attribute, and q elements carrying text. It is a count of the page's q elements only; it never claims anybody read or quoted one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the cite-count README. Idea #916 banked in the idea surge before building.

**Files:** `q-count.html` (tokenized snippet + counting script) · `q-count.css` (reference extract — live rules are the `.q-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the quotation cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the q elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** q-count is a client-side q count for one page — it counts how many q elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE QUOTES instance, prefix `q-`) + feed.html (working FEED QUOTES instance, prefix `fq-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — q-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the dfn-count component (a plain count of the dfn elements actually on the page it runs on, counted from the page itself; a count of the page's dfn elements only, never a claim anybody read one; saves/sends nothing).
