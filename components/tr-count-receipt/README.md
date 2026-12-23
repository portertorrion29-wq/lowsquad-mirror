# COMPONENT — tr-count-receipt

**What:** A receipt strip counted only from the tbody-count instances actually present on the page it runs on — listed by box id, total for that page only. Never a house-wide total, never a claim anybody read a table row element. Saves nothing, sends nothing. Banked Dec 19, 2026 in the idea surge as Idea #1703 before building; built Dec 19, 2026 (builder-update-20min round, following tfoot-count-receipt #1691).

**Files:** `tr-count-receipt.html` · `tr-count-receipt.css` (reference extract — live rules in shared `style.css`).

**Used by:** components.html PAGE TR RECEIPT instance (prefix `trrc-`) + feed-counts.html FEED TR RECEIPT instance (prefix `ftrrc-`). Banked and used in the same run, Dec 19, 2026.

**Meter note:** no gap closes. Remaining meter unchanged: (1) live-domain native serving, (2b) server-side publish-from-the-board, (3b) server-side form inbox, (4b) DBMG-side built-in CDN. Queued-next: td-count-receipt (banked in the surge as the next rung after this one).
