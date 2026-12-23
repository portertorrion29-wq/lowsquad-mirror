# COMPONENT — span-count-receipt

**What:** A receipt strip counted only from the span-count instances actually present on the page it runs on. The script scans the page for `.span-count` instances, lists each by box id, and prints the total for that page only. It never prints a house-wide total and never claims anybody read or used one. It saves nothing and sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1399 before building; built Dec 19, 2026 (home-base-build-advance-daily run, following div-count-receipt #1398).

**Files:** `span-count-receipt.html` (tokenized snippet + counting script) · `span-count-receipt.css` (reference extract — live rules are the `.span-count-receipt*` section in shared `style.css`).

**Usage:**
1. Paste the snippet after the span-count instances it receipts, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the instances actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Used by:** components.html (working PAGE SPAN RECEIPT instance, prefix `src-` — on that page it lists the PAGE SPAN instance, prefix `span-`, box `span-box`) + feed.html (working FEED SPAN RECEIPT instance, prefix `fsrc-` — on that page it lists the FEED SPAN instance, prefix `fspan-`, box `fspan-box`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — span-count-receipt is a client-side receipt pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a new plain count or receipt in the same honest pattern, named in the run log.
