# COMPONENT — label-count-receipt

**What:** A receipt strip counted only from the label-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody used a label element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following textarea-count-receipt) as Idea #2068.

**Files:** `label-count-receipt.html` · `label-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE LABEL count instance (prefix `plab-`) + PAGE LABEL RECEIPT instance (prefix `plabrc-`) + feed-counts.html FEED LABEL RECEIPT instance (prefix `flabrc-`, counting the standing FEED LABEL instance `flab-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: landmark-count-receipt (Idea #2070, banked Dec 20, 2026).
