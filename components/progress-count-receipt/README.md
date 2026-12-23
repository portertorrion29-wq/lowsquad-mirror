# COMPONENT — progress-count-receipt

**What:** A receipt strip counted only from the progress-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read, understood, or acted on a progress bar. Saves nothing, sends nothing. Built Dec 19, 2026 (builder-update-20min round, following meter-count-receipt; Idea #1564).

**Files:** `progress-count-receipt.html` · `progress-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE PROGRESS RECEIPT instance (prefix `prgrc-`) + feed.html FEED PROGRESS RECEIPT instance (prefix `fprgrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: mark-count-receipt (Idea #1570) in the same honest pattern.
