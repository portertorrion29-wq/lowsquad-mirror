# COMPONENT — small-count

**What:** A plain count of the small elements actually on the page it runs on. The script counts every small element on that page and prints the classes counted from the page itself: total small elements (small), small elements carrying a title attribute, and small elements carrying text. It is a count of the page's small elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the code-count README.

**Files:** `small-count.html` (tokenized snippet + counting script) · `small-count.css` (reference extract — live rules are the `.small-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the small-print cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the small elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** small-count is a client-side small count for one page — it counts how many small elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SMALL instance, prefix `small-`) + feed.html (working FEED SMALL instance, prefix `fsmall-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — small-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the span-count component (a plain count of the span elements actually on the page it runs on, counted from the page itself; a count of the page's span elements only, never a claim anybody read one; saves/sends nothing).
