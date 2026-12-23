# COMPONENT — dfn-count

**What:** A plain count of the dfn elements actually on the page it runs on. The script counts every dfn element on that page and prints the classes counted from the page itself: total dfn elements (dfn), dfn elements carrying a title attribute, and dfn elements carrying text. It is a count of the page's dfn elements only; it never claims anybody read or learned a definition from one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the q-count README. Idea #922 banked in the idea surge before building.

**Files:** `dfn-count.html` (tokenized snippet + counting script) · `dfn-count.css` (reference extract — live rules are the `.dfn-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the definition cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the dfn elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** dfn-count is a client-side dfn count for one page — it counts how many dfn elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE DEFINITIONS instance, prefix `dfn-`) + feed.html (working FEED DEFINITIONS instance, prefix `fdfn-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — dfn-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the kbd-count component (a plain count of the kbd elements actually on the page it runs on, counted from the page itself; a count of the page's kbd elements only, never a claim anybody read one; saves/sends nothing).
