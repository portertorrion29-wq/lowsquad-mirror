# COMPONENT — blockquote-count

**What:** A plain count of the blockquotes actually on the page it runs on. The script counts every blockquote element on that page and prints the classes counted from the page itself: total blockquotes (blockquote), blockquotes carrying a cite attribute, and blockquotes carrying a footer or citation element. It is a count of the page's blockquotes only; it never claims anybody read or agreed with one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the figure-count README. Idea #870 banked in the idea surge before building.

**Files:** `blockquote-count.html` (tokenized snippet + counting script) · `blockquote-count.css` (reference extract — live rules are the `.blockquote-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the blockquote cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the blockquotes actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** blockquote-count is a client-side blockquote count for one page — it counts how many blockquotes that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE BLOCKQUOTES instance, prefix `bq-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — blockquote-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the time-count component (a plain count of the time elements actually on the page it runs on, counted from the page itself; a count of the page's time elements only, never a claim anybody read one; saves/sends nothing).
