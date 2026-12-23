# COMPONENT — canvas-count-receipt

**What:** A receipt strip counted only from the canvas-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody viewed or drew on a canvas. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following blockquote-count-receipt) as Idea #1992.

**Files:** `canvas-count-receipt.html` · `canvas-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE CANVAS RECEIPT instance (prefix `cnvrc-`, counting the PAGE CANVAS count instance `cnv-` added to that page in the same run) + feed-counts.html FEED CANVAS RECEIPT instance (prefix `fcnvrc-`, counting the FEED CANVAS count instance `fcnv-` added to that page in the same run). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: video-count-receipt (Idea #1999, banked Dec 20).
