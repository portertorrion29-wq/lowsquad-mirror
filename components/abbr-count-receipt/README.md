# COMPONENT — abbr-count-receipt

**What:** A receipt strip counted only from the abbr-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or expanded an abbreviation. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-capability-expansion-2h run, following slot-count-receipt).

**Files:** `abbr-count-receipt.html` · `abbr-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE ABBR RECEIPT instance (prefix `abbrrc-`, counting the PAGE ABBREVIATIONS instance `abbr-` already standing on that page) + feed-counts.html FEED ABBR RECEIPT instance (prefix `fabbrrc-`, counting the FEED ABBREVIATIONS instance `fabbr-` already standing on that page). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: address-count-receipt.
