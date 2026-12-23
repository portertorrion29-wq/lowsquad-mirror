# COMPONENT — b-count-receipt

**What:** A receipt strip counted only from the b-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a b element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-capability-expansion-2h run, following em-count-receipt) as Idea #1900.

**Files:** `b-count-receipt.html` · `b-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE B RECEIPT instance (prefix `brc-`, counting the PAGE B instance `b-` already standing on that page) + feed-counts.html FEED B RECEIPT instance (prefix `fbrc-`, counting the FEED B instance `fb-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: i-count-receipt.
