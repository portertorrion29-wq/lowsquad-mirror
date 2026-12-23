# COMPONENT — image-count-receipt

**What:** A receipt strip counted only from the image-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody viewed an image. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following heading-count-receipt) as Idea #2083.

**Files:** `image-count-receipt.html` · `image-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE IMAGE RECEIPT instance (prefix `picrc-`, counting the standing PAGE IMAGES instance `ic-`) + feed-counts.html FEED IMAGES count instance (prefix `fic-`) + FEED IMAGE RECEIPT instance (prefix `ficrc-`, counting the standing `fic-` instance). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: link-count-receipt (Idea #2095, banked Dec 20, 2026).
