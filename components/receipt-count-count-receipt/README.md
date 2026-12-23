# COMPONENT — receipt-count-count-receipt

**What:** A receipt strip counted only from the receipt-count-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a receipt-count count. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round) as Idea #2209, following receipt-count-count (#2189). Its own box carries the class `receipt-count-count-receipt`, which the `.receipt-count-count` selector never matches, so it never receipts itself.

**Files:** `receipt-count-count-receipt.html` · `receipt-count-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE RECEIPT-COUNT-COUNT RECEIPT instance (prefix `prccrc-`, counting the standing PAGE RECEIPT-COUNT-COUNT instance `prcc-`) + feed-counts.html FEED RECEIPT-COUNT-COUNT RECEIPT instance (prefix `frccrc-`, counting the standing FEED RECEIPT-COUNT-COUNT instance `frcc-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: receipt-count-count-count (Idea #2216).
