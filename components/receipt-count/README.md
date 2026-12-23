# COMPONENT — receipt-count

**What:** A plain count of the *-count-receipt instances actually present on the page it runs on — total receipt instances and receipt instances carrying a title, each counted from the page itself. A count of this page's receipts only, never a house-wide total, never a claim anybody read a receipt. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round) as Idea #2176, following link-element-count-receipt (#2174), which completed the receipt family at 108 of 108 — this counter proves the family from the page's own markup. Its own box carries the class `receipt-count`, which does not match the `*-count-receipt` pattern, so it never counts itself.

**Files:** `receipt-count.html` · `receipt-count.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE RECEIPT-COUNT instance (prefix `prc-`) + feed-counts.html FEED RECEIPT-COUNT instance (prefix `frc-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: receipt-count-receipt (Idea #2182).
