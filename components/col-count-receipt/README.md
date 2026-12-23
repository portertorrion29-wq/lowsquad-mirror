# COMPONENT — col-count-receipt

**What:** A receipt strip counted only from the col-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody used a col element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following base-count-receipt) as Idea #1840.

**Files:** `col-count-receipt.html` · `col-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE COL RECEIPT instance (prefix `colrc-`, counting the PAGE COL instance `col-` already standing on that page) + feed-counts.html FEED COL RECEIPT instance (prefix `fcolrc-`, counting the FEED COL instance `fcol-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: colgroup-count-receipt (Idea #1847, banked Dec 20).
