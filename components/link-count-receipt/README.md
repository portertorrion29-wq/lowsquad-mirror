# COMPONENT — link-count-receipt

**What:** A receipt strip counted only from the link-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody followed a link. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following image-count-receipt) as Idea #2095.

**Files:** `link-count-receipt.html` · `link-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE LINK RECEIPT instance (prefix `plcrc-`, counting the standing PAGE LINKS instance `lc-`) + feed-counts.html FEED LINK RECEIPT instance (prefix `flkrc-`, counting the standing FEED LINKS instance `flc-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: picture-count-receipt (Idea #2102, banked Dec 20, 2026).
