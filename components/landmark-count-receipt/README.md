# COMPONENT — landmark-count-receipt

**What:** A receipt strip counted only from the landmark-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody used a landmark element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following label-count-receipt) as Idea #2070.

**Files:** `landmark-count-receipt.html` · `landmark-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE LANDMARK RECEIPT instance (prefix `plmrc-`, counting the standing PAGE LANDMARKS instance `lm-`) + feed-counts.html FEED LANDMARK RECEIPT instance (prefix `flmrc-`, counting the standing FEED LANDMARKS instance `flm-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: heading-count-receipt (Idea #2076, banked Dec 20, 2026).
