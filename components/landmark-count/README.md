# COMPONENT — landmark-count

**What:** A plain count of the landmark elements actually on the page it runs on. The script counts every landmark element on that page and prints the classes counted from the page itself: total landmark elements (header, nav, main, footer, aside), and each landmark type counted apart. It is a count of the page's landmark elements only; it never claims anybody used one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min run) — the queued-next named in the details-count README. Idea #888 banked in the idea surge before building.

**Files:** `landmark-count.html` (tokenized snippet + counting script) · `landmark-count.css` (reference extract — live rules are the `.landmark-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the landmark cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the landmark elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** landmark-count is a client-side landmark count for one page — it counts how many landmark elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE LANDMARKS instance, prefix `lm-`) + feed.html (working FEED LANDMARKS instance, prefix `flm-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — landmark-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the address-count component (a plain count of the address elements actually on the page it runs on, counted from the page itself; a count of the page's address elements only, never a claim anybody contacted one; saves/sends nothing).
