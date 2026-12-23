# COMPONENT — div-count-receipt

**What:** A receipt strip counted only from the div-count instances actually present on the page it runs on. The script scans the page for `.div-count` instances, lists each by box id, and prints the total for that page only. It never prints a house-wide total and never claims anybody read or used one. It saves nothing and sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1398 before building; built Dec 19, 2026 (builder-capability-expansion-2h run, following div-count #1395).

**Files:** `div-count-receipt.html` (tokenized snippet + counting script) · `div-count-receipt.css` (reference extract — live rules are the `.div-count-receipt*` section in shared `style.css`).

**Usage:**
1. Paste the snippet after the div-count instances it receipts, replace every `{{TOKEN}}`; give the instance its own `{{PREFIX}}`.
2. True lines only (verified house copy, no phone numbers).
3. The part counts only the instances actually on the page it runs on, saves nothing, sends nothing, and never prints LIVE unverified.

**Used by:** components.html (working PAGE DIV RECEIPT instance, prefix `drc-` — on that page it lists the PAGE DIV instance, prefix `div-`, box `div-box`) + feed.html (working FEED DIV RECEIPT instance, prefix `fdrc-` — on that page it lists the FEED DIV instance, prefix `fdiv-`, box `fdiv-box`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes — div-count-receipt is a client-side receipt pattern. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a new plain count or receipt in the same honest pattern, named in the run log.
