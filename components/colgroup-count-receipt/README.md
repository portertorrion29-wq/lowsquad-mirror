# COMPONENT — colgroup-count-receipt

**What:** A receipt strip counted only from the colgroup-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody used a colgroup element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-capability-expansion-2h run, following col-count-receipt) as Idea #1847.

**Files:** `colgroup-count-receipt.html` · `colgroup-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE COLGROUP RECEIPT instance (prefix `colgrc-`, counting the PAGE COLGROUP instance `colg-` already standing on that page) + feed-counts.html FEED COLGROUP RECEIPT instance (prefix `fcolgrc-`, counting the FEED COLGROUP instance `fcolg-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: caption-class-count-receipt.
