# COMPONENT — time-count

**What:** A plain count of the time elements actually on the page it runs on. The script counts every time element on that page and prints the classes counted from the page itself: total time elements (time), time elements carrying a datetime attribute, and time elements carrying text. It is a count of the page's time elements only; it never claims anybody read or acted on one. It saves nothing and sends nothing to the house. Banked Dec 18, 2026 (builder-update-20min round) — the queued-next named in the blockquote-count README. Idea #871 banked in the idea surge before building.

**Files:** `time-count.html` (tokenized snippet + counting script) · `time-count.css` (reference extract — live rules are the `.time-count*` section in shared `style.css`).

**Usage:**
1. Paste the snippet where the time cue belongs, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the time elements actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Honest scope:** time-count is a client-side time count for one page — it counts how many time elements that page carries, in the classes above, and claims nothing about any visitor.

**Used by:** components.html (working PAGE TIMES instance, prefix `tm-`). Banked and used in the same run, Dec 18, 2026.

**Meter note:** no gap closes — time-count is a client-side counting pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: the details-count component (a plain count of the details elements actually on the page it runs on, counted from the page itself; a count of the page's details elements only, never a claim anybody opened one; saves/sends nothing).
