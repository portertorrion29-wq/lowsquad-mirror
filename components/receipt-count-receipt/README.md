# COMPONENT — receipt-count-receipt

**What:** A receipt strip counted only from the receipt-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a receipt count. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round) as Idea #2182, following receipt-count (#2176), which counted the completed receipt family (108 counts / 108 receipts) from the page's own markup — this receipt keeps that counter's own rung honest. Its own box carries the class `receipt-count-receipt`, which the `.receipt-count` selector never matches, so it never receipts itself.

**Files:** `receipt-count-receipt.html` \u00b7 `receipt-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE RECEIPT-COUNT RECEIPT instance (prefix `prcrc-`, counting the standing PAGE RECEIPT-COUNT instance `prc-`) + feed-counts.html FEED RECEIPT-COUNT RECEIPT instance (prefix `frcrc-`, counting the standing FEED RECEIPT-COUNT instance `frc-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: receipt-count-count (Idea #2189).
