# COMPONENT — caption-count

**What:** A plain count of the caption elements actually on the page it runs on. The script counts every caption element on that page and prints the classes counted from the page itself: total caption elements (caption), caption elements carrying a title attribute, and caption elements carrying text. It is a count of the page's caption elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 in the idea surge as Idea #1188 (builder-update-20min round); built Dec 19, 2026 (builder-update-20min round, following summary-count).

**Files:** `caption-count.html` (tokenized snippet + counting script) · `caption-count.css` (reference extract — live rules are the `.caption-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the caption cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the caption elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** caption-count is a client-side caption count for one page — it counts how many caption elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE CAPTION instance, prefix `cap-`) + feed.html (working FEED CAPTION instance, prefix `fcap-`). Banked Dec 19, 2026 and built/used Dec 19, 2026.

**Meter note:** no gap closes — caption-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the figcaption-count component (a plain count of the figcaption elements actually on the page it runs on, counted from the page itself; a count of the page's figcaption elements only, never a claim anybody read one; saves/sends nothing). Idea #1194 banked in the surge.
