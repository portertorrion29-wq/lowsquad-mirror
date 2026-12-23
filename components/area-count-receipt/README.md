# COMPONENT — area-count-receipt

**What:** A receipt strip counted only from the area-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody clicked or used an area element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following address-count-receipt).

**Files:** `area-count-receipt.html` · `area-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE AREA RECEIPT instance (prefix `arrc-`, counting the PAGE AREA instances `ar-`/`ahr-` already standing on that page) + feed-counts.html FEED AREA RECEIPT instance (prefix `farrc-`, counting the FEED AREA instances `far-`/`fahr-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: map-count-receipt.
