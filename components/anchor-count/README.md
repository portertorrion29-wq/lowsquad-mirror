# COMPONENT — anchor-count

**What:** A plain count of the anchor (a) elements actually on the page it runs on. The script counts every anchor element on that page and prints the classes counted from the page itself: total anchor elements (a), anchor elements carrying an href attribute, anchor elements carrying a class, and anchor elements carrying text. It is a count of the page's anchor elements only; it never claims anybody opened, clicked, or followed one. It saves nothing and sends nothing to the house. Banked Dec 19, 2026 (builder-update-20min round) — the queued-next named in the span-count-receipt README ("a new plain count or receipt in the same honest pattern"). Idea #1415.

**Files:** `anchor-count.html` (tokenized snippet + counting script) · `anchor-count.css` (reference extract — live rules are the `.anchor-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the anchor cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the anchor elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** anchor-count is a client-side anchor count for one page — it counts how many anchor elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE ANCHOR instance, prefix `anc-`) + feed.html (working FEED ANCHOR instance, prefix `fanc-`) + live.html (working LIVE ANCHOR instance, prefix `lanc-`, Idea #1416) + games.html (working GAMES ANCHOR instance, prefix `ganc-`, Idea #1417). Banked and used in the same round, Dec 19, 2026.

**Meter note:** no gap closes — anchor-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the anchor-count-receipt component (Idea #1419 — a receipt strip counted only from the anchor-count instances actually present on the page it runs on, listed by box id, total for that page only; never a house-wide total, never a claim anybody read or used one; saves/sends nothing).
