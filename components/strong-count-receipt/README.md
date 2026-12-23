# COMPONENT — strong-count-receipt

**What:** A receipt strip counted only from the strong-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a strong element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following small-count-receipt) as Idea #1921.

**Files:** `strong-count-receipt.html` · `strong-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE STRONG RECEIPT instance (prefix `strongrc-`, counting the PAGE STRONG instance `strong-` already standing on that page) + feed-counts.html FEED STRONG RECEIPT instance (prefix `fstrongrc-`, counting the FEED STRONG instance `fstrong-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: sub-count-receipt (banked Dec 20, 2026 in the idea surge as the next unreceipted rung standing after strong in the library sequence).
