# COMPONENT — var-count-receipt

**What:** A receipt strip counted only from the var-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read or used a var element. Saves nothing, sends nothing. Built Dec 20, 2026 (builder-update-20min round, following style-count-receipt) as Idea #2130.

**Files:** `var-count-receipt.html` · `var-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components-receipts.html PAGE VAR RECEIPT instance (prefix `pvarrc-`, counting the standing PAGE VARIABLES instance `var-`) + feed-counts.html FEED VAR RECEIPT instance (prefix `fvarrc-`, counting the standing FEED VARIABLES instance `fvar-`). Banked and used in the same round, Dec 20, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: word-count-receipt (Idea #2137, banked Dec 20, 2026).
