# COMPONENT — data-count-receipt

**What:** A receipt strip counted only from the data-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or used one. Saves nothing, sends nothing. Built Dec 19, 2026 (builder-update-20min round, following data-count #939; Idea #1540).

**Files:** `data-count-receipt.html` · `data-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE DATA RECEIPT instance (prefix `datarc-`) + feed.html FEED DATA RECEIPT instance (prefix `fdatarc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: datalist-count-receipt (Idea #1545) in the same honest pattern.
