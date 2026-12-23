# COMPONENT — ol-count-receipt

**What:** A receipt strip counted only from the ol-count instances actually present on the page it runs on — listed by box id, total for that page only; never a house-wide total, never a claim anybody read or used one. Saves nothing, sends nothing. Banked Dec 19, 2026 as Idea #1464; built Dec 19, 2026 (builder-update-20min round, following ol-count #1463).

**Files:** `ol-count-receipt.html` · `ol-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE OL RECEIPT instance (prefix `olrc-`) + feed.html FEED OL RECEIPT instance (prefix `folrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: a new plain count or receipt in the same honest pattern (dl-count).
