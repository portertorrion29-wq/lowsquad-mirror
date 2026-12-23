# COMPONENT — style-count-receipt

**What:** A receipt strip counted only from the style-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody saw a style element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-growth-daily rep, following script-count-receipt) as Idea #2123.

**Files:** `style-count-receipt.html` · `style-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE STYLE count instance (prefix `psty-`) + PAGE STYLE RECEIPT instance (prefix `pstyrc-`, counting `psty-`) + feed-counts.html FEED STYLE RECEIPT instance (prefix `fstyrc-`, counting the standing FEED STYLE instance `fsty-`). Banked and used in the same rep, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: var-count-receipt (Idea #2130, banked Dec 20, 2026).
