# COMPONENT — legend-count-receipt

**What:** A receipt strip counted only from the legend-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody used a legend. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following form-count-receipt) as Idea #2034.

**Files:** `legend-count-receipt.html` · `legend-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE LEGEND count instance (prefix `pleg-`) + PAGE LEGEND RECEIPT instance (prefix `plegrc-`) + feed-counts.html FEED LEGEND RECEIPT instance (prefix `flegrc-`, counting the standing FEED LEGEND instance `fleg-`). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: option-count-receipt (Idea #2046, banked Dec 20, 2026).
