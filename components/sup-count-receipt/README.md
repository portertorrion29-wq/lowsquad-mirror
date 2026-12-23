# COMPONENT — sup-count-receipt

**What:** A receipt strip counted only from the sup-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a sup element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following sub-count-receipt) as Idea #1939.

**Files:** `sup-count-receipt.html` · `sup-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE SUP RECEIPT instance (prefix `suprc-`, counting the PAGE SUP instance `sup-` already standing on that page) + feed-counts.html FEED SUP RECEIPT instance (prefix `fsuprc-`, counting the FEED SUP instance `fsup-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: u-count-receipt (banked Dec 20, 2026 in the idea surge as the next unreceipted rung standing after sup in the library sequence).
