# COMPONENT — span-count

**What:** A plain count of the span elements actually on the page it runs on. The script counts every span element on that page and prints the classes counted from the page itself: total span elements (span), span elements carrying a class, span elements carrying an id, and span elements carrying text. It is a count of the page's span elements only; it never claims anybody read one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the small-count README.

**Files:** `span-count.html` (tokenized snippet + counting script) · `span-count.css` (reference extract — live rules are the `.span-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the span cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the span elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** span-count is a client-side span count for one page — it counts how many span elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE SPAN instance, prefix `span-`) + feed.html (working FEED SPAN instance, prefix `fspan-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — span-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the strong-count component (a plain count of the strong elements actually on the page it runs on, counted from the page itself; a count of the page's strong elements only, never a claim anybody read one; saves/sends nothing).
