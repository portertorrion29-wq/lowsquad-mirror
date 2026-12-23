# COMPONENT — map-count-receipt

**What:** A receipt strip counted only from the map-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody clicked an image map. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following area-count-receipt).

**Files:** `map-count-receipt.html` · `map-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE MAP RECEIPT instance (prefix `mprc-`, counting the PAGE MAP instance `mp-` already standing on that page) + feed-counts.html FEED MAP RECEIPT instance (prefix `fmprc-`, counting the FEED MAP instance `fmp-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: title-count-receipt (Idea #1795, banked Dec 20 and still unbuilt).
