# COMPONENT — receipt-count-count

**What:** A plain count of the receipt-count instances actually present on the page it runs on — total receipt-count instances and receipt-count instances carrying a title, each counted from the page itself. A count of this page's receipt-count instances only, never a house-wide total, never a claim anybody read a receipt count. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round) as Idea #2189, following receipt-count-receipt (#2182). Its own box carries the class `receipt-count-count`, which the `.receipt-count` class-token selector never matches, so it never counts itself.

**Files:** `receipt-count-count.html` · `receipt-count-count.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE RECEIPT-COUNT-COUNT instance (prefix `prcc-`) + feed-counts.html FEED RECEIPT-COUNT-COUNT instance (prefix `frcc-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: receipt-count-count-receipt (Idea #2209).
