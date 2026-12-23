# COMPONENT — picture-count-receipt

**What:** A receipt strip counted only from the picture-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody viewed a picture. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following link-count-receipt) as Idea #2102.

**Files:** `picture-count-receipt.html` · `picture-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE PICTURE RECEIPT instance (prefix `ppicrc-`, counting the standing PAGE PICTURE instance `ppic-` added this round on components-receipts.html) + feed-counts.html FEED PICTURE RECEIPT instance (prefix `fpicrc-`, counting the standing FEED PICTURE instance `fpic-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: link-element-count-receipt (Idea #2109, banked Dec 20, 2026).
