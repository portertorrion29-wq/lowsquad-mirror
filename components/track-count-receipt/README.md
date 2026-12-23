# COMPONENT — track-count-receipt

**What:** A receipt strip counted only from the track-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or used a track element. Saves nothing, sends nothing. Banked Dec 20, 2026 in the idea surge as Idea #1763 before building; built Dec 20, 2026 (builder-update-20min run, following source-count-receipt #1756).

**Files:** `track-count-receipt.html` · `track-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE TRACK RECEIPT instance (prefix `trkrc-`, counting the PAGE TRACK instance `trk-` already standing on that page) + feed-counts.html FEED TRACK RECEIPT instance (prefix `ftrkrc-`, counting the FEED TRACK instance `ftrk-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: template-count-receipt (Idea #1769).
