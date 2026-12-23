# COMPONENT — video-count-receipt

**What:** A receipt strip counted only from the video-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody played or watched a video. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following canvas-count-receipt) as Idea #1999.

**Files:** `video-count-receipt.html` · `video-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE VIDEO RECEIPT instance (prefix `vidrc-`, counting that page's standing PAGE PLAYERS video-count instance `vc-`) + feed-counts.html FEED VIDEO RECEIPT instance (prefix `fvidrc-`, counting the FEED VIDEO count instance `fvid-` added to that page in the same run). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: button-element-count-receipt (Idea #2006, banked Dec 20).
