# COMPONENT — u-count-receipt

**What:** A receipt strip counted only from the u-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a u element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following sup-count-receipt) as Idea #1946.

**Files:** `u-count-receipt.html` · `u-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE U RECEIPT instance (prefix `urc-`, counting the PAGE U instance `u-` already standing on that page) + feed-counts.html FEED U RECEIPT instance (prefix `furc-`, counting the FEED U instance `fu-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: ul-count-receipt (banked Dec 20, 2026 in the idea surge as the next unreceipted rung standing after u in the library sequence).
