# COMPONENT — small-count-receipt

**What:** A receipt strip counted only from the small-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a small element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following i-count-receipt) as Idea #1914.

**Files:** `small-count-receipt.html` · `small-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE SMALL RECEIPT instance (prefix `smallrc-`, counting the PAGE SMALL instance `small-` already standing on that page) + feed-counts.html FEED SMALL RECEIPT instance (prefix `fsmallrc-`, counting the FEED SMALL instance `fsmall-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: strong-count-receipt (banked Dec 20, 2026 in the idea surge as the next unreceipted rung standing after small in the library sequence on components-receipts.html).
