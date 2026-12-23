# COMPONENT — address-count-receipt

**What:** A receipt strip counted only from the address-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody contacted an address. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following abbr-count-receipt).

**Files:** `address-count-receipt.html` · `address-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE ADDRESS RECEIPT instance (prefix `addrrc-`, counting the PAGE ADDRESSES instance `adr-` already standing on that page) + feed-counts.html FEED ADDRESS RECEIPT instance (prefix `faddrrc-`, counting the FEED ADDRESSES instance `fadr-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: area-count-receipt.
