# COMPONENT — s-count-receipt

**What:** A receipt strip counted only from the s-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read an s element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-capability-expansion-2h run, following u-count-receipt).

**Files:** `s-count-receipt.html` · `s-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE S RECEIPT instance (prefix `srec-`, counting the PAGE S instance `s-` already standing on that page) + feed-counts.html FEED S RECEIPT instance (prefix `fsrec-`, counting the FEED S instance `fs-` already standing on that page). Banked and used in the same run, Dec 20, 2026. (Prefix `srec-` chosen because `src-` already belongs to the span-count-receipt instance.)

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: wbr-count-receipt (the next unreceipted rung — wbr, br, hr counts stand without receipts).
