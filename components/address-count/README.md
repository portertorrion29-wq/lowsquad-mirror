# COMPONENT — address-count

**What:** A plain count of the address elements actually on the page it runs on. The script counts every address element on that page and prints the classes counted from the page itself: total address elements (address), address elements carrying text, and address elements carrying a link. It is a count of the page's address elements only; it never claims anybody contacted one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the landmark-count README. Idea #894 banked in the idea surge before building.

**Files:** `address-count.html` (tokenized snippet + counting script) · `address-count.css` (reference extract — live rules are the `.address-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the address cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the address elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** address-count is a client-side address count for one page — it counts how many address elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE ADDRESSES instance, prefix `adr-`) + feed.html (working FEED ADDRESSES instance, prefix `fadr-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — address-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the abbr-count component (a plain count of the abbr elements actually on the page it runs on, counted from the page itself; a count of the page's abbr elements only, never a claim anybody read one; saves/sends nothing).
