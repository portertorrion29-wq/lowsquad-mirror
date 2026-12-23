# COMPONENT — meter-count-receipt

**What:** A receipt strip counted only from the meter-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read, understood, or acted on a gauge. Saves nothing, sends nothing. Built Dec 19, 2026 (builder-update-20min round, following output-count-receipt; Idea #1562).

**Files:** `meter-count-receipt.html` · `meter-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE OUTPUT RECEIPT instance (prefix `outrc-`) + feed.html FEED OUTPUT RECEIPT instance (prefix `foutrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: progress-count-receipt in the same honest pattern.
