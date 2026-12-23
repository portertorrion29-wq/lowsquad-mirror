# COMPONENT — wbr-count

**What:** A plain count of the wbr elements actually on the page it runs on. The script counts every wbr element on that page and prints the classes counted from the page itself: total wbr elements (wbr), wbr elements carrying a title attribute, and wbr elements carrying a class. A wbr element is a void break-opportunity marker and carries no text, so no text class is counted. It is a count of the page's wbr elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the sup-count README. Idea #1037.

**Files:** `wbr-count.html` (tokenized snippet + counting script) · `wbr-count.css` (reference extract — live rules are the `.wbr-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the wbr cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the wbr elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** wbr-count is a client-side wbr count for one page — it counts how many wbr elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE WBR instance, prefix `wbr-`) + feed.html (working FEED WBR instance, prefix `fwbr-`). Banked and used in the same round, Dec 18, 2026.

**Meter note:** no gap closes — wbr-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the br-count component (a plain count of the br elements actually on the page it runs on, counted from the page itself; a count of the page's br elements only, never a claim anybody read one; saves/sends nothing). Idea #1048 banked in the surge.
