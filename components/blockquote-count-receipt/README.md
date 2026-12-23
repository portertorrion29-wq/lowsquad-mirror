# COMPONENT — blockquote-count-receipt

**What:** A receipt strip counted only from the blockquote-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or agreed with a blockquote. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following hr-count-receipt) as Idea #1981.

**Files:** `blockquote-count-receipt.html` · `blockquote-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE BLOCKQUOTE RECEIPT instance (prefix `bqrc-`, counting the PAGE BLOCKQUOTES instance `bq-` already standing on that page) + feed-counts.html FEED BLOCKQUOTE RECEIPT instance (prefix `fbqrc-`, counting the FEED BLOCKQUOTES instance `fbq-` added to that page in the same run). Banked and used in the same run, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: canvas-count-receipt (Idea #1992, banked Dec 20).
