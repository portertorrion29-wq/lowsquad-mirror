# COMPONENT — door-count-receipt

**What:** A receipt strip counted only from the door-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody opened a door or visited a page. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following dialog-count-receipt) as Idea #2018.

**Files:** `door-count-receipt.html` · `door-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE DOOR RECEIPT instance (prefix `dorc-`, counting that page's standing PAGE DOORS door-count instance `dc-`) + feed-counts.html FEED DOOR RECEIPT instance (prefix `fdorc-`, counting the FEED DOORS count instance `fdc-` added to that page in the same run). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: fieldset-count-receipt (Idea #2020, banked Dec 20, 2026).
